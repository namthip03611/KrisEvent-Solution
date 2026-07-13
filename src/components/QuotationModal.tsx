import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Check, ChevronRight, ChevronLeft, Calendar, Building, User, Mail, Phone, Clock, FileText, CheckCircle2, DollarSign } from 'lucide-react';
import { Language, ServiceId, QuotationRequest } from '../types';
import { TRANSLATIONS } from '../translations';

interface QuotationModalProps {
  currentLang: Language;
  isOpen: boolean;
  onClose: () => void;
  preSelectedServiceId: ServiceId | null;
}

export default function QuotationModal({
  currentLang,
  isOpen,
  onClose,
  preSelectedServiceId,
}: QuotationModalProps) {
  if (!isOpen) return null;

  const t = TRANSLATIONS[currentLang];

  // Steps state: 1, 2, 3 or 'success'
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3 | 'success'>(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [requestId, setRequestId] = useState('');

  // Form Fields State
  const [formData, setFormData] = useState<QuotationRequest>({
    fullName: '',
    companyName: '',
    email: '',
    phoneNumber: '',
    selectedServices: preSelectedServiceId ? [preSelectedServiceId] : [],
    eventDate: '',
    durationDays: '1',
    estimatedBudget: '',
    additionalDetails: '',
  });

  // Validation Errors State
  const [errors, setErrors] = useState<Partial<Record<keyof QuotationRequest | 'services', string>>>({});

  // Reset form
  const handleReset = () => {
    setFormData({
      fullName: '',
      companyName: '',
      email: '',
      phoneNumber: '',
      selectedServices: preSelectedServiceId ? [preSelectedServiceId] : [],
      eventDate: '',
      durationDays: '1',
      estimatedBudget: '',
      additionalDetails: '',
    });
    setErrors({});
    setCurrentStep(1);
  };

  const handleInputChange = (field: keyof QuotationRequest, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear error for this field
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  const handleServiceToggle = (id: ServiceId) => {
    setFormData((prev) => {
      const isSelected = prev.selectedServices.includes(id);
      const updated = isSelected
        ? prev.selectedServices.filter((s) => s !== id)
        : [...prev.selectedServices, id];
      
      // Clear error for services selection
      if (errors.selectedServices) {
        setErrors((err) => {
          const copy = { ...err };
          delete copy.selectedServices;
          return copy;
        });
      }
      
      return { ...prev, selectedServices: updated };
    });
  };

  // Validate step logic
  const validateStep = (step: 1 | 2 | 3): boolean => {
    const newErrors: Partial<Record<keyof QuotationRequest | 'services', string>> = {};

    if (step === 1) {
      if (!formData.fullName.trim()) newErrors.fullName = t.quotationModal.validation.required;
      if (!formData.companyName.trim()) newErrors.companyName = t.quotationModal.validation.required;
      
      if (!formData.email.trim()) {
        newErrors.email = t.quotationModal.validation.required;
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        newErrors.email = t.quotationModal.validation.emailInvalid;
      }

      if (!formData.phoneNumber.trim()) {
        newErrors.phoneNumber = t.quotationModal.validation.required;
      } else if (!/^[0-9\-+()]{9,15}$/.test(formData.phoneNumber.replace(/\s/g, ''))) {
        newErrors.phoneNumber = t.quotationModal.validation.phoneInvalid;
      }
    }

    if (step === 2) {
      if (formData.selectedServices.length === 0) {
        newErrors.selectedServices = t.quotationModal.validation.serviceRequired;
      }
      if (!formData.eventDate) {
        newErrors.eventDate = t.quotationModal.validation.required;
      }
      if (!formData.durationDays || parseInt(formData.durationDays) <= 0) {
        newErrors.durationDays = t.quotationModal.validation.required;
      }
      if (!formData.estimatedBudget) {
        newErrors.estimatedBudget = t.quotationModal.validation.required;
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (currentStep === 1 && validateStep(1)) {
      setCurrentStep(2);
    } else if (currentStep === 2 && validateStep(2)) {
      setCurrentStep(3);
    }
  };

  const handleBack = () => {
    if (currentStep === 2) setCurrentStep(1);
    if (currentStep === 3) setCurrentStep(2);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (currentStep === 3) {
      setIsSubmitting(true);
      
      // Simulate API submit delay
      setTimeout(() => {
        // Generate nice alphanumeric tracking code
        const randomString = Math.random().toString(36).substring(2, 7).toUpperCase();
        const generatedId = `KRIS-2026-${randomString}`;
        
        setRequestId(generatedId);
        setIsSubmitting(false);
        setCurrentStep('success');
      }, 1200);
    }
  };

  // Helper to translate ServiceIds to Labels
  const getServiceLabel = (id: ServiceId) => {
    switch (id) {
      case 'event-staffing':
        return 'Event Staffing';
      case 'retail-support':
        return 'Retail Support';
      case 'roadshows':
        return 'Roadshows';
      case 'on-site-management':
        return 'On-site Management';
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 font-sans" id="quote-modal-overlay">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/40 backdrop-blur-sm"
          id="quote-modal-backdrop"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 20 }}
          className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl z-10 overflow-hidden flex flex-col max-h-[90vh] border border-black/5"
          id="quote-modal-window"
        >
          {/* Header */}
          <div className="p-6 border-b border-black/[0.06] flex items-center justify-between bg-[#f9f9fb]">
            <div>
              <h3 className="font-serif text-lg md:text-xl font-normal text-primary">
                {t.quotationModal.title}
              </h3>
              {currentStep !== 'success' && (
                <p className="text-xs text-on-surface-variant mt-1">
                  {t.quotationModal.subtitle}
                </p>
              )}
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-black/5 transition-colors text-on-surface-variant hover:text-primary cursor-pointer"
              id="quote-modal-close-icon"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Stepper progress indicator */}
          {currentStep !== 'success' && (
            <div className="bg-[#f5f5f7] px-6 py-3 border-b border-black/[0.06] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold font-sans ${
                  currentStep >= 1 ? 'bg-primary text-white' : 'bg-[#eaeaea] border border-black/[0.04] text-[#88888b]'
                }`}>
                  1
                </span>
                <span className={`text-xs font-semibold ${currentStep === 1 ? 'text-primary font-bold' : 'text-[#99999d]'}`}>
                  {t.quotationModal.step1}
                </span>
              </div>
              <div className="h-[1px] bg-black/10 flex-1 mx-4" />
              <div className="flex items-center gap-2">
                <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold font-sans ${
                  currentStep >= 2 ? 'bg-primary text-white' : 'bg-[#eaeaea] border border-black/[0.04] text-[#88888b]'
                }`}>
                  2
                </span>
                <span className={`text-xs font-semibold ${currentStep === 2 ? 'text-primary font-bold' : 'text-[#99999d]'}`}>
                  {t.quotationModal.step2}
                </span>
              </div>
              <div className="h-[1px] bg-black/10 flex-1 mx-4" />
              <div className="flex items-center gap-2">
                <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold font-sans ${
                  currentStep >= 3 ? 'bg-primary text-white' : 'bg-[#eaeaea] border border-black/[0.04] text-[#88888b]'
                }`}>
                  3
                </span>
                <span className={`text-xs font-semibold ${currentStep === 3 ? 'text-primary font-bold' : 'text-[#99999d]'}`}>
                  {t.quotationModal.step3}
                </span>
              </div>
            </div>
          )}

          {/* Scrollable Content Form */}
          <form onSubmit={handleSubmit} className="overflow-y-auto flex-1 p-6 space-y-6 bg-white">
            {currentStep === 1 && (
              <div className="space-y-4" id="quote-form-step-1">
                {/* Full Name */}
                <div className="space-y-1.5">
                  <label className="text-xs font-serif italic font-normal text-primary flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-primary" />
                    {t.quotationModal.fields.fullName} <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.fullName}
                    onChange={(e) => handleInputChange('fullName', e.target.value)}
                    placeholder={t.quotationModal.fields.fullNamePlaceholder}
                    className="w-full px-4 py-3 bg-[#fafafc] border border-black/[0.08] rounded-xl text-sm focus:outline-none focus:border-primary focus:bg-white transition-all text-primary placeholder-[#99999d]"
                    id="field-fullName"
                  />
                  {errors.fullName && (
                    <p className="text-xs text-red-500 font-medium">{errors.fullName}</p>
                  )}
                </div>

                {/* Company Name */}
                <div className="space-y-1.5">
                  <label className="text-xs font-serif italic font-normal text-primary flex items-center gap-1.5">
                    <Building className="w-3.5 h-3.5 text-primary" />
                    {t.quotationModal.fields.companyName} <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.companyName}
                    onChange={(e) => handleInputChange('companyName', e.target.value)}
                    placeholder={t.quotationModal.fields.companyNamePlaceholder}
                    className="w-full px-4 py-3 bg-[#fafafc] border border-black/[0.08] rounded-xl text-sm focus:outline-none focus:border-primary focus:bg-white transition-all text-primary placeholder-[#99999d]"
                    id="field-companyName"
                  />
                  {errors.companyName && (
                    <p className="text-xs text-red-500 font-medium">{errors.companyName}</p>
                  )}
                </div>

                {/* Contact Email */}
                <div className="space-y-1.5">
                  <label className="text-xs font-serif italic font-normal text-primary flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-primary" />
                    {t.quotationModal.fields.email} <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    placeholder={t.quotationModal.fields.emailPlaceholder}
                    className="w-full px-4 py-3 bg-[#fafafc] border border-black/[0.08] rounded-xl text-sm focus:outline-none focus:border-primary focus:bg-white transition-all text-primary placeholder-[#99999d]"
                    id="field-email"
                  />
                  {errors.email && (
                    <p className="text-xs text-red-500 font-medium">{errors.email}</p>
                  )}
                </div>

                {/* Phone Number */}
                <div className="space-y-1.5">
                  <label className="text-xs font-serif italic font-normal text-primary flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-primary" />
                    {t.quotationModal.fields.phoneNumber} <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    value={formData.phoneNumber}
                    onChange={(e) => handleInputChange('phoneNumber', e.target.value)}
                    placeholder={t.quotationModal.fields.phoneNumberPlaceholder}
                    className="w-full px-4 py-3 bg-[#fafafc] border border-black/[0.08] rounded-xl text-sm focus:outline-none focus:border-primary focus:bg-white transition-all text-primary placeholder-[#99999d]"
                    id="field-phoneNumber"
                  />
                  {errors.phoneNumber && (
                    <p className="text-xs text-red-500 font-medium">{errors.phoneNumber}</p>
                  )}
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <div className="space-y-5" id="quote-form-step-2">
                {/* Services Checklist Multiple Selection */}
                <div className="space-y-2">
                  <label className="text-xs font-serif italic font-normal text-primary block">
                    {t.quotationModal.fields.selectServices} <span className="text-red-500">*</span>
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {(['event-staffing', 'retail-support', 'roadshows', 'on-site-management'] as ServiceId[]).map((serviceId) => {
                      const isSelected = formData.selectedServices.includes(serviceId);
                      return (
                        <button
                          key={serviceId}
                          type="button"
                          onClick={() => handleServiceToggle(serviceId)}
                          className={`flex items-center gap-2 p-3 border rounded-xl text-xs font-semibold text-left transition-all cursor-pointer ${
                            isSelected
                              ? 'border-primary bg-primary/[0.06] text-primary'
                              : 'border-black/[0.08] bg-[#fafafc] text-secondary hover:border-black/20'
                          }`}
                        >
                          <div className={`w-4.5 h-4.5 rounded flex items-center justify-center border shrink-0 transition-all ${
                            isSelected
                              ? 'border-primary bg-primary text-white'
                              : 'border-black/[0.12] bg-[#fafafc]'
                          }`}>
                            {isSelected && <Check className="w-3 h-3 text-white stroke-[3px]" />}
                          </div>
                          <span>{getServiceLabel(serviceId)}</span>
                        </button>
                      );
                    })}
                  </div>
                  {errors.selectedServices && (
                    <p className="text-xs text-red-500 font-medium">{errors.selectedServices}</p>
                  )}
                </div>

                {/* Event Date */}
                <div className="space-y-1.5">
                  <label className="text-xs font-serif italic font-normal text-primary flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-primary" />
                    {t.quotationModal.fields.eventDate} <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    value={formData.eventDate}
                    onChange={(e) => handleInputChange('eventDate', e.target.value)}
                    className="w-full px-4 py-3 bg-[#fafafc] border border-black/[0.08] rounded-xl text-sm focus:outline-none focus:border-primary focus:bg-white transition-all text-primary placeholder-[#99999d]"
                    id="field-eventDate"
                  />
                  {errors.eventDate && (
                    <p className="text-xs text-red-500 font-medium">{errors.eventDate}</p>
                  )}
                </div>

                {/* Duration & Budget Grid */}
                <div className="grid grid-cols-2 gap-4">
                  {/* Event Duration */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-serif italic font-normal text-primary flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-primary" />
                      {t.quotationModal.fields.duration} <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="number"
                      min="1"
                      value={formData.durationDays}
                      onChange={(e) => handleInputChange('durationDays', e.target.value)}
                      className="w-full px-4 py-3 bg-[#fafafc] border border-black/[0.08] rounded-xl text-sm focus:outline-none focus:border-primary focus:bg-white transition-all text-primary"
                      id="field-duration"
                    />
                    {errors.durationDays && (
                      <p className="text-xs text-red-500 font-medium">{errors.durationDays}</p>
                    )}
                  </div>

                  {/* Budget Ranges Select */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-serif italic font-normal text-primary flex items-center gap-1.5">
                      <DollarSign className="w-3.5 h-3.5 text-primary" />
                      {t.quotationModal.fields.budget} <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={formData.estimatedBudget}
                      onChange={(e) => handleInputChange('estimatedBudget', e.target.value)}
                      className="w-full px-4 py-3 bg-[#fafafc] border border-black/[0.08] rounded-xl text-sm focus:outline-none focus:border-primary focus:bg-white transition-all text-primary cursor-pointer"
                      id="field-budget"
                    >
                      <option value="" className="bg-white text-primary">{t.quotationModal.fields.budgetOptions.placeholder}</option>
                      <option value="under50k" className="bg-white text-primary">{t.quotationModal.fields.budgetOptions.under50k}</option>
                      <option value="between50k200k" className="bg-white text-primary">{t.quotationModal.fields.budgetOptions.between50k200k}</option>
                      <option value="between200k500k" className="bg-white text-primary">{t.quotationModal.fields.budgetOptions.between200k500k}</option>
                      <option value="over500k" className="bg-white text-primary">{t.quotationModal.fields.budgetOptions.over500k}</option>
                    </select>
                    {errors.estimatedBudget && (
                      <p className="text-xs text-red-500 font-medium">{errors.estimatedBudget}</p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {currentStep === 3 && (
              <div className="space-y-4" id="quote-form-step-3">
                {/* Additional Details TextArea */}
                <div className="space-y-1.5">
                  <label className="text-xs font-serif italic font-normal text-primary flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5 text-primary" />
                    {t.quotationModal.fields.additional}
                  </label>
                  <textarea
                    rows={5}
                    value={formData.additionalDetails}
                    onChange={(e) => handleInputChange('additionalDetails', e.target.value)}
                    placeholder={t.quotationModal.fields.additionalPlaceholder}
                    className="w-full px-4 py-3 bg-[#fafafc] border border-black/[0.08] rounded-xl text-sm focus:outline-none focus:border-primary focus:bg-white transition-all text-primary placeholder-[#99999d] resize-none"
                    id="field-additional"
                  />
                </div>
              </div>
            )}

            {currentStep === 'success' && (
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-center py-6 space-y-6"
                id="quote-success-panel"
              >
                {/* Success Icon */}
                <div className="w-16 h-16 bg-green-950/40 rounded-full flex items-center justify-center mx-auto text-green-400 border border-green-800/40">
                  <CheckCircle2 className="w-10 h-10" />
                </div>

                <div className="space-y-2">
                  <h4 className="font-serif text-xl font-normal text-white">
                    {t.quotationModal.success.title}
                  </h4>
                  <p className="text-sm text-on-surface-variant font-sans max-w-sm mx-auto leading-relaxed">
                    {t.quotationModal.success.message}
                  </p>
                </div>

                {/* Request Voucher */}
                <div className="bg-white/5 border border-white/5 rounded-2xl p-5 text-left text-xs space-y-3 relative overflow-hidden">
                  <div className="absolute right-3 top-3 bg-primary/15 text-primary text-[10px] font-bold px-2 py-0.5 rounded uppercase border border-primary/20">
                    verified
                  </div>

                  {/* Ref No */}
                  <div className="pb-2.5 border-b border-white/5 flex justify-between">
                    <span className="font-bold text-on-surface-variant">{t.quotationModal.success.refNo}:</span>
                    <span className="font-bold text-primary font-mono select-all">{requestId}</span>
                  </div>

                  <h5 className="font-serif italic text-primary uppercase text-[10px] tracking-wider pt-1">
                    {t.quotationModal.success.summaryTitle}
                  </h5>

                  <div className="space-y-1 text-[11px] text-white/80">
                    <div className="flex justify-between">
                      <span className="text-on-surface-variant">{t.quotationModal.success.contactPerson}:</span>
                      <span className="font-semibold text-white">{formData.fullName} ({formData.companyName})</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-on-surface-variant">{t.quotationModal.fields.eventDate}:</span>
                      <span className="font-semibold text-white">{formData.eventDate}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-on-surface-variant">{t.quotationModal.fields.duration}:</span>
                      <span className="font-semibold text-white">{formData.durationDays} {currentLang === 'th' ? 'วัน' : 'days'}</span>
                    </div>
                    <div className="flex justify-between pt-1.5 border-t border-dashed border-white/10">
                      <span className="text-on-surface-variant font-bold">{t.quotationModal.success.servicesRequested}:</span>
                      <span className="font-bold text-primary text-right">
                        {formData.selectedServices.map(s => getServiceLabel(s)).join(', ')}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    handleReset();
                    onClose();
                  }}
                  className="w-full py-3.5 bg-primary text-white font-bold rounded-full hover:bg-secondary transition-all cursor-pointer text-sm"
                  id="success-close-action-btn"
                >
                  {t.quotationModal.buttons.successClose}
                </button>
              </motion.div>
            )}
          </form>

          {/* Stepper Buttons Footer */}
          {currentStep !== 'success' && (
            <div className="p-6 border-t border-black/[0.06] bg-[#f9f9fb] flex justify-between gap-4">
              {currentStep > 1 ? (
                <button
                  type="button"
                  onClick={handleBack}
                  className="flex items-center gap-1.5 px-5 py-3 rounded-full border border-black/[0.12] hover:bg-black/5 font-bold text-xs text-primary transition-all cursor-pointer"
                  id="quote-back-btn"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>{t.quotationModal.buttons.back}</span>
                </button>
              ) : (
                <div />
              )}
 
              {currentStep < 3 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="flex items-center gap-1.5 px-6 py-3 bg-primary text-white rounded-full hover:bg-secondary font-bold text-xs shadow transition-all cursor-pointer ml-auto"
                  id="quote-next-btn"
                >
                  <span>{t.quotationModal.buttons.next}</span>
                  <ChevronRight className="w-4 h-4 text-white" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className="flex items-center gap-1.5 px-8 py-3 bg-primary text-white rounded-full hover:bg-secondary disabled:opacity-50 font-bold text-xs shadow transition-all cursor-pointer ml-auto"
                  id="quote-submit-btn"
                >
                  <span>{isSubmitting ? t.quotationModal.buttons.submitting : t.quotationModal.buttons.submit}</span>
                  <Check className="w-4 h-4 text-white" />
                </button>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
