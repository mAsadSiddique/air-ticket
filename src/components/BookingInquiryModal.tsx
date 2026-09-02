import { useEffect, useState, type FormEvent } from "react"
import { Link } from "react-router-dom"
import { MapPin, Plane, Send, ShieldCheck } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"

export type BookingInquiryContext = {
  destination?: string
  flightLabel?: string
}

type FormState = {
  leadName: string
  phone: string
  email: string
  passengers: string
  message: string
  acceptPrivacy: boolean
}

type FormErrors = Partial<Record<keyof FormState, string>>

const INITIAL_FORM: FormState = {
  leadName: "",
  phone: "",
  email: "",
  passengers: "",
  message: "",
  acceptPrivacy: false,
}

const PASSENGER_OPTIONS = Array.from({ length: 9 }, (_, i) => String(i + 1))

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null
  return (
    <p id={id} className="text-xs font-medium text-destructive">
      {message}
    </p>
  )
}

function validate(form: FormState): FormErrors {
  const errors: FormErrors = {}
  if (!form.leadName.trim()) errors.leadName = "Name is required"
  if (!form.phone.trim()) errors.phone = "Phone number is required"
  if (!form.email.trim()) {
    errors.email = "Email is required"
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = "Enter a valid email address"
  }
  if (!form.passengers) errors.passengers = "Select total passengers"
  if (!form.message.trim()) errors.message = "Message is required"
  if (!form.acceptPrivacy) errors.acceptPrivacy = "Please accept the Privacy Policy"
  return errors
}

function defaultMessage(context?: BookingInquiryContext) {
  if (context?.destination) {
    return `I'm looking for flights to ${context.destination}…`
  }
  if (context?.flightLabel) {
    return `I'd like to book ${context.flightLabel}…`
  }
  return "I'm looking for a flight package…"
}

type BookingInquiryModalProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  context?: BookingInquiryContext
}

export function BookingInquiryModal({
  open,
  onOpenChange,
  context,
}: BookingInquiryModalProps) {
  const [form, setForm] = useState<FormState>(INITIAL_FORM)
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (!open) return
    setForm(INITIAL_FORM)
    setErrors({})
    setSubmitting(false)
    setSubmitted(false)
  }, [open, context?.destination, context?.flightLabel])

  const updateField = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => ({ ...prev, [key]: undefined }))
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const nextErrors = validate(form)
    setErrors(nextErrors)
    if (Object.values(nextErrors).some(Boolean)) return

    setSubmitting(true)
    window.setTimeout(() => {
      setSubmitting(false)
      setSubmitted(true)
    }, 700)
  }

  const contextLabel = context?.destination ?? context?.flightLabel
  const ContextIcon = context?.destination ? MapPin : Plane

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[min(90vh,720px)] w-full max-w-[700px] gap-0 p-0 sm:max-w-[700px]">
        <div className="shrink-0 border-b border-border px-6 pt-5 pb-4 pr-12">
          <DialogHeader>
            <DialogTitle className="text-xl">Get Flight Quote</DialogTitle>
            <DialogDescription className="mt-1 text-sm leading-relaxed">
              Fill in your details and we&apos;ll send a personalized quote.
            </DialogDescription>
          </DialogHeader>
          {contextLabel ? (
            <div className="mt-3 inline-flex max-w-full items-center gap-1.5 rounded-lg border border-border bg-muted/50 px-2.5 py-1 text-xs font-semibold text-foreground">
              <ContextIcon className="size-3 shrink-0 text-primary" />
              <span className="truncate">{contextLabel}</span>
            </div>
          ) : null}
        </div>

        {submitted ? (
          <div className="px-6 py-12 text-center">
            <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-emerald-500/12 text-emerald-600 dark:text-emerald-400">
              <ShieldCheck className="size-6" />
            </div>
            <h3 className="mt-4 text-lg font-bold tracking-tight text-foreground">
              Enquiry sent
            </h3>
            <p className="mx-auto mt-1.5 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Thanks, {form.leadName.trim().split(" ")[0] || "traveller"}. We&apos;ll
              be in touch shortly with your quote.
            </p>
            <Button
              type="button"
              className="mt-6 rounded-xl px-8"
              onClick={() => onOpenChange(false)}
            >
              Done
            </Button>
          </div>
        ) : (
          <form
            className="flex min-h-0 flex-1 flex-col"
            onSubmit={handleSubmit}
            noValidate
          >
            <div className="min-h-0 flex-1 space-y-4 overflow-y-auto px-6 py-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="inquiry-leadName">
                    Lead Passenger Name <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="inquiry-leadName"
                    name="leadName"
                    placeholder="Muhammad Ali"
                    value={form.leadName}
                    onChange={(e) => updateField("leadName", e.target.value)}
                    aria-invalid={!!errors.leadName}
                    aria-describedby={
                      errors.leadName ? "inquiry-leadName-error" : undefined
                    }
                    autoComplete="name"
                  />
                  <FieldError id="inquiry-leadName-error" message={errors.leadName} />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="inquiry-passengers">
                    Total Passengers <span className="text-destructive">*</span>
                  </Label>
                  <Select
                    value={form.passengers || undefined}
                    onValueChange={(v) => updateField("passengers", v)}
                  >
                    <SelectTrigger
                      id="inquiry-passengers"
                      aria-invalid={!!errors.passengers}
                      className={cn(
                        "h-11 rounded-xl border-input bg-background px-3.5 shadow-xs",
                        !form.passengers && "text-muted-foreground/60"
                      )}
                    >
                      <SelectValue placeholder="Select passengers" />
                    </SelectTrigger>
                    <SelectContent>
                      {PASSENGER_OPTIONS.map((n) => (
                        <SelectItem key={n} value={n}>
                          {n} {n === "1" ? "Passenger" : "Passengers"}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FieldError
                    id="inquiry-passengers-error"
                    message={errors.passengers}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="inquiry-phone">
                    Active Number <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="inquiry-phone"
                    name="phone"
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    value={form.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                    aria-invalid={!!errors.phone}
                    aria-describedby={errors.phone ? "inquiry-phone-error" : undefined}
                    autoComplete="tel"
                  />
                  <FieldError id="inquiry-phone-error" message={errors.phone} />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="inquiry-email">
                    Email Address <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="inquiry-email"
                    name="email"
                    type="email"
                    placeholder="you@email.com"
                    value={form.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "inquiry-email-error" : undefined}
                    autoComplete="email"
                  />
                  <FieldError id="inquiry-email-error" message={errors.email} />
                </div>

                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="inquiry-message">
                    Message <span className="text-destructive">*</span>
                  </Label>
                  <Textarea
                    id="inquiry-message"
                    name="message"
                    placeholder={defaultMessage(context)}
                    value={form.message}
                    onChange={(e) => updateField("message", e.target.value)}
                    aria-invalid={!!errors.message}
                    aria-describedby={
                      errors.message ? "inquiry-message-error" : undefined
                    }
                    className="min-h-[96px] resize-none"
                  />
                  <FieldError id="inquiry-message-error" message={errors.message} />
                </div>
              </div>

              <label className="flex cursor-pointer items-start gap-2.5 pt-1">
                <input
                  id="inquiry-privacy"
                  type="checkbox"
                  checked={form.acceptPrivacy}
                  onChange={(e) => updateField("acceptPrivacy", e.target.checked)}
                  aria-invalid={!!errors.acceptPrivacy}
                  aria-describedby={
                    errors.acceptPrivacy ? "inquiry-privacy-error" : undefined
                  }
                  className="mt-0.5 size-4 shrink-0 rounded border-input accent-primary aria-invalid:outline-2 aria-invalid:outline-offset-1 aria-invalid:outline-destructive"
                />
                <span className="text-sm leading-snug text-muted-foreground">
                  I accept the{" "}
                  <Link
                    to="/disclaimer"
                    className="font-semibold text-primary underline-offset-2 hover:underline"
                    onClick={(e) => e.stopPropagation()}
                  >
                    Privacy Policy
                  </Link>
                  <span className="text-destructive"> *</span>
                </span>
              </label>
              <FieldError
                id="inquiry-privacy-error"
                message={errors.acceptPrivacy}
              />
            </div>

            <div className="flex shrink-0 items-center justify-between gap-4 border-t border-border px-6 py-4">
              <p className="hidden text-xs text-muted-foreground sm:block">
                We typically respond within one business day.
              </p>
              <Button
                type="submit"
                size="lg"
                disabled={submitting}
                className="h-11 w-full rounded-xl font-semibold shadow-md shadow-primary/20 sm:w-auto sm:min-w-[160px]"
              >
                {submitting ? "Sending…" : "Send Enquiry"}
                {!submitting && <Send className="size-4" />}
              </Button>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  )
}
