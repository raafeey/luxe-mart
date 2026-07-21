import { forwardRef, useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { motion } from 'framer-motion'
import { toast } from 'sonner'
import { Star, Trash2, ChevronLeft } from 'lucide-react'
import Button from '@/components/ui/Button'
import Switch from '@/components/ui/Switch'
import AccountSidebar from '@/components/layout/AccountSidebar'
import {
  editAddress,
  deleteAddress,
  getAddressDetail,
} from '@/api/address'

export default function AddressForm() {
  const navigate = useNavigate()
  // The address being edited is passed via ?id= in the URL. Reading it from the
  // URL (rather than a global store) keeps it stable across React StrictMode's
  // double-mount, which previously wiped the id and blanked the form.
  const [searchParams] = useSearchParams()
  const editId = searchParams.get('id')
  const [isDefault, setIsDefault] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const editMode = Boolean(editId)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm()

  useEffect(() => {
    if (!editId) return
    getAddressDetail(editId)
      .then((res) => {
        const d = res?.data ?? {}
        reset({
          realName: d.real_name || d.realName,
          phone: d.phone,
          province: d.province,
          city: d.city,
          district: d.district,
          detail: d.detail,
          postCode: d.post_code || d.postCode,
        })
        setIsDefault(d.is_default === 1 || d.isDefault === 1)
      })
      .catch(() => {})
  }, [editId, reset])

  const onSubmit = async (values) => {
    if (!values.realName || !values.phone || !values.detail) {
      toast.error('Please fill required fields')
      return
    }
    if (!/^\+?[\d\s\-()]{6,20}$/.test(values.phone)) {
      toast.error('Invalid phone number')
      return
    }
    setSubmitting(true)
    try {
      await editAddress({
        id: editId ?? null,
        real_name: values.realName,
        phone: values.phone,
        province: values.province || '',
        city: values.city || '',
        district: values.district || '',
        detail: values.detail,
        post_code: values.postCode || '',
        is_default: isDefault ? 1 : 0,
      })
      toast.success(editMode ? 'Address updated' : 'Address added')
      navigate('/account/addresses')
    } catch (e) {
      toast.error(e?.message || 'Could not save')
    } finally {
      setSubmitting(false)
    }
  }

  const onDelete = async () => {
    if (!editId) return
    setDeleting(true)
    try {
      await deleteAddress({ id: editId })
      toast.success('Address removed')
      navigate('/account/addresses')
    } catch (e) {
      toast.error(e?.message || 'Could not delete')
    } finally {
      setDeleting(false)
    }
  }

  return (
    <div className="container-wide py-8 lg:py-10">
      <div className="grid lg:grid-cols-12 gap-6 lg:gap-8">
        <div className="lg:col-span-3">
          <AccountSidebar />
        </div>

        <div className="lg:col-span-9 max-w-2xl">
          <button
            onClick={() => navigate('/account/addresses')}
            className="inline-flex items-center gap-1.5 text-sm text-ink-500 hover:text-ink-900 mb-3"
          >
            <ChevronLeft className="h-4 w-4" /> Back to addresses
          </button>
          <h1 className="text-2xl lg:text-3xl font-extrabold text-ink-900">
            {editMode ? 'Edit address' : 'New address'}
          </h1>
          <p className="mt-1 text-sm text-ink-500">
            We use this address to deliver your orders.
          </p>

          <motion.form
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            onSubmit={handleSubmit(onSubmit)}
            className="mt-6 space-y-5"
          >
            <div className="rounded-3xl bg-white border border-ink-100 shadow-soft p-5 lg:p-6 space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Recipient" error={errors.realName?.message}>
                  <FormInput
                    placeholder="Full name"
                    {...register('realName', { required: 'Required' })}
                  />
                </Field>
                <Field label="Phone" error={errors.phone?.message}>
                  <FormInput
                    type="tel"
                    placeholder="11-digit phone"
                    {...register('phone', { required: 'Required' })}
                  />
                </Field>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <Field label="Province">
                  <FormInput placeholder="e.g. California" {...register('province')} />
                </Field>
                <Field label="City">
                  <FormInput placeholder="e.g. Los Angeles" {...register('city')} />
                </Field>
                <Field label="District">
                  <FormInput placeholder="e.g. Downtown" {...register('district')} />
                </Field>
              </div>

              <Field label="Detailed address" error={errors.detail?.message}>
                <FormInput
                  placeholder="Street, building, unit"
                  {...register('detail', { required: 'Required' })}
                />
              </Field>

              <Field label="Postal code">
                <FormInput placeholder="Optional" {...register('postCode')} />
              </Field>

              <div className="pt-2 flex items-center justify-between">
                <span className="text-sm text-ink-700 inline-flex items-center gap-2">
                  <Star className="h-4 w-4 text-amber-500" /> Set as default
                </span>
                <Switch checked={isDefault} onChange={setIsDefault} />
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <Button type="submit" size="lg" loading={submitting}>
                {editMode ? 'Save changes' : 'Add address'}
              </Button>
              {editMode && (
                <Button
                  size="lg"
                  variant="outline"
                  type="button"
                  loading={deleting}
                  onClick={onDelete}
                  iconLeft={<Trash2 className="h-4 w-4" />}
                >
                  Delete address
                </Button>
              )}
              <Button
                size="lg"
                variant="ghost"
                type="button"
                onClick={() => navigate('/account/addresses')}
              >
                Cancel
              </Button>
            </div>
          </motion.form>
        </div>
      </div>
    </div>
  )
}

function Field({ label, error, children }) {
  return (
    <div className="flex-1">
      <label className="block text-[10px] font-bold text-ink-500 uppercase tracking-wide mb-1.5">
        {label}
      </label>
      {children}
      {error && <p className="mt-1 text-[11px] text-rose-500">{error}</p>}
    </div>
  )
}

const FormInput = forwardRef(function FormInput(props, ref) {
  return (
    <input
      ref={ref}
      className="w-full h-11 px-4 rounded-2xl bg-ink-50 border border-transparent text-sm text-ink-900 placeholder:text-ink-400 outline-none focus:bg-white focus:border-brand-300 transition"
      {...props}
    />
  )
})
