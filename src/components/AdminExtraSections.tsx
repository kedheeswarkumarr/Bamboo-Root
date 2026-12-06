import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import {
  Plus,
  Pencil,
  Trash2,
  Save,
  X,
  Tag,
  FileText,
  Star,
  Eye,
  EyeOff,
  RefreshCw,
} from 'lucide-react';
import { supabase } from '@/lib/supabase';

type Section = 'offers' | 'content' | 'reviews';

type Coupon = {
  id: string;
  code: string;
  description: string;
  discount_type: 'percentage' | 'fixed';
  discount_value: number;
  minimum_order_value: number;
  max_uses: number | null;
  used_count: number;
  starts_at: string | null;
  expires_at: string | null;
  is_active: boolean;
};

type WebsiteContent = {
  id: string;
  content_key: string;
  title: string;
  body: string;
  image_url: string | null;
  is_active: boolean;
  updated_at: string;
};

type Review = {
  id: string;
  customer_name: string;
  customer_email: string | null;
  product_name: string;
  rating: number;
  review_text: string;
  is_visible: boolean;
  created_at: string;
};

const db = supabase as any;

const card =
  'rounded-2xl border border-[#ebe5da] bg-white shadow-sm';

const input =
  'input-field';

const buttonPrimary =
  'inline-flex items-center justify-center gap-2 rounded-lg bg-[#29251f] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#494137] disabled:cursor-not-allowed disabled:opacity-50';

const buttonSecondary =
  'inline-flex items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50';

function dateLabel(value: string | null) {
  if (!value) return 'No date';
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? 'No date'
    : date.toLocaleDateString('en-IN');
}

function Message({
  children,
  type = 'error',
}: {
 children: ReactNode;
  type?: 'error' | 'success';
}) {
  return (
    <div
      className={`rounded-xl border px-4 py-3 text-sm ${
        type === 'success'
          ? 'border-green-200 bg-green-50 text-green-700'
          : 'border-red-200 bg-red-50 text-red-700'
      }`}
    >
      {children}
    </div>
  );
}

export default function AdminExtraSections({
  section,
}: {
  section: Section;
}) {
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [content, setContent] = useState<WebsiteContent[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);

  const emptyCoupon = {
    code: '',
    description: '',
    discount_type: 'percentage' as 'percentage' | 'fixed',
    discount_value: '',
    minimum_order_value: '0',
    max_uses: '',
    starts_at: '',
    expires_at: '',
    is_active: true,
  };

  const emptyContent = {
    content_key: '',
    title: '',
    body: '',
    image_url: '',
    is_active: true,
  };

  const [couponForm, setCouponForm] = useState(emptyCoupon);
  const [contentForm, setContentForm] = useState(emptyContent);

  const loadSection = async () => {
    setLoading(true);
    setError('');

    if (section === 'offers') {
      const { data, error: queryError } = await db
        .from('coupons')
        .select('*')
        .order('created_at', { ascending: false });

      if (queryError) {
        setError(queryError.message || 'Could not load coupons.');
      } else {
        setCoupons(data || []);
      }
    }

    if (section === 'content') {
      const { data, error: queryError } = await db
        .from('website_content')
        .select('*')
        .order('updated_at', { ascending: false });

      if (queryError) {
        setError(queryError.message || 'Could not load website content.');
      } else {
        setContent(data || []);
      }
    }

    if (section === 'reviews') {
      const { data, error: queryError } = await db
        .from('product_reviews')
        .select('*')
        .order('created_at', { ascending: false });

      if (queryError) {
        setError(queryError.message || 'Could not load reviews.');
      } else {
        setReviews(data || []);
      }
    }

    setLoading(false);
  };

  useEffect(() => {
    setShowForm(false);
    setEditingId(null);
    setSuccess('');
    setError('');
    loadSection();
  }, [section]);

  const resetForms = () => {
    setShowForm(false);
    setEditingId(null);
    setCouponForm(emptyCoupon);
    setContentForm(emptyContent);
    setError('');
  };

  const startNew = () => {
    resetForms();
    setShowForm(true);
  };

  const startEditCoupon = (coupon: Coupon) => {
    setEditingId(coupon.id);
    setCouponForm({
      code: coupon.code,
      description: coupon.description || '',
      discount_type: coupon.discount_type,
      discount_value: String(coupon.discount_value),
      minimum_order_value: String(coupon.minimum_order_value ?? 0),
      max_uses: coupon.max_uses == null ? '' : String(coupon.max_uses),
      starts_at: coupon.starts_at
        ? coupon.starts_at.slice(0, 16)
        : '',
      expires_at: coupon.expires_at
        ? coupon.expires_at.slice(0, 16)
        : '',
      is_active: coupon.is_active,
    });
    setError('');
    setShowForm(true);
  };

  const startEditContent = (item: WebsiteContent) => {
    setEditingId(item.id);
    setContentForm({
      content_key: item.content_key,
      title: item.title || '',
      body: item.body || '',
      image_url: item.image_url || '',
      is_active: item.is_active,
    });
    setError('');
    setShowForm(true);
  };

  const saveCoupon = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);
    setError('');
    setSuccess('');

    const value = Number(couponForm.discount_value);
    const minimum = Number(couponForm.minimum_order_value);
    const maxUses = couponForm.max_uses
      ? Number(couponForm.max_uses)
      : null;

    if (
      !couponForm.code.trim() ||
      !Number.isFinite(value) ||
      value <= 0 ||
      !Number.isFinite(minimum) ||
      minimum < 0 ||
      (maxUses !== null &&
        (!Number.isInteger(maxUses) || maxUses <= 0))
    ) {
      setError('Please enter valid coupon details.');
      setSaving(false);
      return;
    }

    if (
      couponForm.discount_type === 'percentage' &&
      value > 100
    ) {
      setError('Percentage discount cannot be more than 100.');
      setSaving(false);
      return;
    }

    const payload = {
      code: couponForm.code.trim().toUpperCase(),
      description: couponForm.description.trim(),
      discount_type: couponForm.discount_type,
      discount_value: value,
      minimum_order_value: minimum,
      max_uses: maxUses,
      starts_at: couponForm.starts_at
        ? new Date(couponForm.starts_at).toISOString()
        : null,
      expires_at: couponForm.expires_at
        ? new Date(couponForm.expires_at).toISOString()
        : null,
      is_active: couponForm.is_active,
    };

    const result = editingId
      ? await db.from('coupons').update(payload).eq('id', editingId)
      : await db.from('coupons').insert(payload);

    setSaving(false);

    if (result.error) {
      setError(result.error.message || 'Could not save the coupon.');
      return;
    }

    resetForms();
    setSuccess(editingId ? 'Coupon updated.' : 'Coupon created.');
    await loadSection();
  };

  const saveContent = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);
    setError('');
    setSuccess('');

    if (
      !contentForm.content_key.trim() ||
      !contentForm.title.trim() ||
      !contentForm.body.trim()
    ) {
      setError('Please enter the content key, title and text.');
      setSaving(false);
      return;
    }

    const payload = {
      content_key: contentForm.content_key
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9_-]+/g, '_'),
      title: contentForm.title.trim(),
      body: contentForm.body.trim(),
      image_url: contentForm.image_url.trim() || null,
      is_active: contentForm.is_active,
      updated_at: new Date().toISOString(),
    };

    const result = editingId
      ? await db
          .from('website_content')
          .update(payload)
          .eq('id', editingId)
      : await db.from('website_content').insert(payload);

    setSaving(false);

    if (result.error) {
      setError(result.error.message || 'Could not save website content.');
      return;
    }

    resetForms();
    setSuccess(editingId ? 'Content updated.' : 'Content added.');
    await loadSection();
  };

  const deleteRecord = async (
    table: 'coupons' | 'website_content' | 'product_reviews',
    id: string,
    label: string,
  ) => {
    if (!window.confirm(`Delete this ${label}? This cannot be undone.`)) {
      return;
    }

    setError('');
    setSuccess('');

    const { error: deleteError } = await db
      .from(table)
      .delete()
      .eq('id', id);

    if (deleteError) {
      setError(deleteError.message || `Could not delete ${label}.`);
      return;
    }

    setSuccess(`${label} deleted.`);
    await loadSection();
  };

  const toggleCoupon = async (coupon: Coupon) => {
    const { error: updateError } = await db
      .from('coupons')
      .update({ is_active: !coupon.is_active })
      .eq('id', coupon.id);

    if (updateError) {
      setError(updateError.message || 'Could not update coupon status.');
      return;
    }

    await loadSection();
  };

  const toggleContent = async (item: WebsiteContent) => {
    const { error: updateError } = await db
      .from('website_content')
      .update({
        is_active: !item.is_active,
        updated_at: new Date().toISOString(),
      })
      .eq('id', item.id);

    if (updateError) {
      setError(updateError.message || 'Could not update content status.');
      return;
    }

    await loadSection();
  };

  const toggleReview = async (review: Review) => {
    const { error: updateError } = await db
      .from('product_reviews')
      .update({ is_visible: !review.is_visible })
      .eq('id', review.id);

    if (updateError) {
      setError(updateError.message || 'Could not update review visibility.');
      return;
    }

    await loadSection();
  };

  const heading =
    section === 'offers'
      ? 'Offers & Coupons'
      : section === 'content'
        ? 'Website Content'
        : 'Customer Reviews';

  const description =
    section === 'offers'
      ? 'Create and manage discount codes for your store.'
      : section === 'content'
        ? 'Manage text and image entries stored for your website.'
        : 'Review customer feedback and control its visibility.';

  return (
    <div className="space-y-5">
      <div className={`${card} flex flex-wrap items-center justify-between gap-4 p-5`}>
        <div>
          <h2 className="font-serif text-xl font-semibold text-gray-800">
            {heading}
          </h2>
          <p className="mt-1 text-sm text-gray-500">{description}</p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={loadSection}
            className={buttonSecondary}
            title="Refresh"
          >
            <RefreshCw className="h-4 w-4" />
            Refresh
          </button>

          {section !== 'reviews' && (
            <button type="button" onClick={startNew} className={buttonPrimary}>
              <Plus className="h-4 w-4" />
              {section === 'offers' ? 'Add Coupon' : 'Add Content'}
            </button>
          )}
        </div>
      </div>

      {error && <Message>{error}</Message>}
      {success && <Message type="success">{success}</Message>}

      {showForm && section === 'offers' && (
        <form onSubmit={saveCoupon} className={`${card} space-y-4 p-5`}>
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-gray-800">
              {editingId ? 'Edit Coupon' : 'Create Coupon'}
            </h3>
            <button type="button" onClick={resetForms} className="text-gray-500">
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label-text">Coupon Code *</label>
              <input
                required
                className={input}
                placeholder="e.g. BAMBOO10"
                value={couponForm.code}
                onChange={(e) =>
                  setCouponForm({ ...couponForm, code: e.target.value })
                }
              />
            </div>

            <div>
              <label className="label-text">Discount Type *</label>
              <select
                className={input}
                value={couponForm.discount_type}
                onChange={(e) =>
                  setCouponForm({
                    ...couponForm,
                    discount_type: e.target.value as 'percentage' | 'fixed',
                  })
                }
              >
                <option value="percentage">Percentage (%)</option>
                <option value="fixed">Fixed amount (₹)</option>
              </select>
            </div>

            <div>
              <label className="label-text">Discount Value *</label>
              <input
                required
                type="number"
                min="0.01"
                step="0.01"
                className={input}
                value={couponForm.discount_value}
                onChange={(e) =>
                  setCouponForm({
                    ...couponForm,
                    discount_value: e.target.value,
                  })
                }
              />
            </div>

            <div>
              <label className="label-text">Minimum Order Value (₹)</label>
              <input
                type="number"
                min="0"
                step="0.01"
                className={input}
                value={couponForm.minimum_order_value}
                onChange={(e) =>
                  setCouponForm({
                    ...couponForm,
                    minimum_order_value: e.target.value,
                  })
                }
              />
            </div>

            <div>
              <label className="label-text">Maximum Uses</label>
              <input
                type="number"
                min="1"
                step="1"
                className={input}
                placeholder="Leave blank for unlimited"
                value={couponForm.max_uses}
                onChange={(e) =>
                  setCouponForm({ ...couponForm, max_uses: e.target.value })
                }
              />
            </div>

            <div>
              <label className="label-text">Description</label>
              <input
                className={input}
                placeholder="Short offer description"
                value={couponForm.description}
                onChange={(e) =>
                  setCouponForm({
                    ...couponForm,
                    description: e.target.value,
                  })
                }
              />
            </div>

            <div>
              <label className="label-text">Start Date (optional)</label>
              <input
                type="datetime-local"
                className={input}
                value={couponForm.starts_at}
                onChange={(e) =>
                  setCouponForm({ ...couponForm, starts_at: e.target.value })
                }
              />
            </div>

            <div>
              <label className="label-text">Expiry Date (optional)</label>
              <input
                type="datetime-local"
                className={input}
                value={couponForm.expires_at}
                onChange={(e) =>
                  setCouponForm({ ...couponForm, expires_at: e.target.value })
                }
              />
            </div>
          </div>

          <label className="flex items-center gap-2 text-sm text-gray-700">
            <input
              type="checkbox"
              checked={couponForm.is_active}
              onChange={(e) =>
                setCouponForm({ ...couponForm, is_active: e.target.checked })
              }
            />
            Coupon is active
          </label>

          <div className="flex flex-wrap gap-2">
            <button type="submit" disabled={saving} className={buttonPrimary}>
              <Save className="h-4 w-4" />
              {saving ? 'Saving...' : 'Save Coupon'}
            </button>
            <button type="button" onClick={resetForms} className={buttonSecondary}>
              Cancel
            </button>
          </div>
        </form>
      )}

      {showForm && section === 'content' && (
        <form onSubmit={saveContent} className={`${card} space-y-4 p-5`}>
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-gray-800">
              {editingId ? 'Edit Website Content' : 'Add Website Content'}
            </h3>
            <button type="button" onClick={resetForms} className="text-gray-500">
              <X className="h-5 w-5" />
            </button>
          </div>

          <div>
            <label className="label-text">Content Key *</label>
            <input
              required
              className={input}
              placeholder="e.g. home_hero or about_us"
              value={contentForm.content_key}
              onChange={(e) =>
                setContentForm({
                  ...contentForm,
                  content_key: e.target.value,
                })
              }
            />
            <p className="mt-1 text-xs text-gray-400">
              Use a unique key without spaces, such as home_hero.
            </p>
          </div>

          <div>
            <label className="label-text">Title *</label>
            <input
              required
              className={input}
              value={contentForm.title}
              onChange={(e) =>
                setContentForm({ ...contentForm, title: e.target.value })
              }
            />
          </div>

          <div>
            <label className="label-text">Website Text *</label>
            <textarea
              required
              rows={5}
              className={`${input} resize-y`}
              value={contentForm.body}
              onChange={(e) =>
                setContentForm({ ...contentForm, body: e.target.value })
              }
            />
          </div>

          <div>
            <label className="label-text">Image URL (optional)</label>
            <input
              type="url"
              className={input}
              placeholder="https://..."
              value={contentForm.image_url}
              onChange={(e) =>
                setContentForm({ ...contentForm, image_url: e.target.value })
              }
            />
          </div>

          {contentForm.image_url && (
            <img
              src={contentForm.image_url}
              alt="Content preview"
              className="h-40 w-full rounded-xl object-cover"
            />
          )}

          <label className="flex items-center gap-2 text-sm text-gray-700">
            <input
              type="checkbox"
              checked={contentForm.is_active}
              onChange={(e) =>
                setContentForm({ ...contentForm, is_active: e.target.checked })
              }
            />
            Content is active
          </label>

          <div className="flex flex-wrap gap-2">
            <button type="submit" disabled={saving} className={buttonPrimary}>
              <Save className="h-4 w-4" />
              {saving ? 'Saving...' : 'Save Content'}
            </button>
            <button type="button" onClick={resetForms} className={buttonSecondary}>
              Cancel
            </button>
          </div>
        </form>
      )}

      {loading ? (
        <div className={`${card} p-10 text-center text-sm text-gray-500`}>
          Loading {heading.toLowerCase()}...
        </div>
      ) : (
        <>
          {section === 'offers' && (
            <div className={`${card} overflow-hidden`}>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-[#f5f0e6] text-left text-xs uppercase tracking-wider text-gray-500">
                      <th className="px-4 py-3">Coupon</th>
                      <th className="px-4 py-3">Discount</th>
                      <th className="px-4 py-3">Usage</th>
                      <th className="px-4 py-3">Expiry</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {coupons.map((coupon) => (
                      <tr key={coupon.id} className="border-t border-gray-100">
                        <td className="px-4 py-4">
                          <p className="font-semibold text-gray-800">{coupon.code}</p>
                          <p className="text-xs text-gray-500">{coupon.description}</p>
                          <p className="mt-1 text-xs text-gray-400">
                            Min. order: ₹{Number(coupon.minimum_order_value).toFixed(2)}
                          </p>
                        </td>
                        <td className="px-4 py-4 font-medium text-[#8b704e]">
                          {coupon.discount_type === 'percentage'
                            ? `${coupon.discount_value}%`
                            : `₹${coupon.discount_value}`}
                        </td>
                        <td className="px-4 py-4 text-gray-600">
                          {coupon.used_count}
                          {coupon.max_uses == null ? ' / ∞' : ` / ${coupon.max_uses}`}
                        </td>
                        <td className="px-4 py-4 text-gray-600">
                          {dateLabel(coupon.expires_at)}
                        </td>
                        <td className="px-4 py-4">
                          <button
                            type="button"
                            onClick={() => toggleCoupon(coupon)}
                            className={`rounded-full px-3 py-1 text-xs font-semibold ${
                              coupon.is_active
                                ? 'bg-green-50 text-green-700'
                                : 'bg-gray-100 text-gray-600'
                            }`}
                          >
                            {coupon.is_active ? 'Active' : 'Inactive'}
                          </button>
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex justify-end gap-2">
                            <button
                              type="button"
                              onClick={() => startEditCoupon(coupon)}
                              className="rounded-lg p-2 hover:bg-gray-100"
                              title="Edit coupon"
                            >
                              <Pencil className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                deleteRecord('coupons', coupon.id, 'coupon')
                              }
                              className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                              title="Delete coupon"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {!coupons.length && (
                      <tr>
                        <td colSpan={6} className="px-4 py-12 text-center text-gray-500">
                          No coupons created yet. Select Add Coupon to create one.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {section === 'content' && (
            <div className="grid gap-4 lg:grid-cols-2">
              {content.map((item) => (
                <div key={item.id} className={`${card} p-5`}>
                  {item.image_url && (
                    <img
                      src={item.image_url}
                      alt={item.title}
                      className="mb-4 h-40 w-full rounded-xl object-cover"
                    />
                  )}
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#8b704e]">
                        {item.content_key}
                      </p>
                      <h3 className="mt-1 font-serif text-lg font-semibold text-gray-800">
                        {item.title}
                      </h3>
                    </div>
                    <span
                      className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
                        item.is_active
                          ? 'bg-green-50 text-green-700'
                          : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      {item.is_active ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                  <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-gray-600">
                    {item.body}
                  </p>
                  <p className="mt-3 text-xs text-gray-400">
                    Updated: {dateLabel(item.updated_at)}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => startEditContent(item)}
                      className={buttonSecondary}
                    >
                      <Pencil className="h-4 w-4" />
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleContent(item)}
                      className={buttonSecondary}
                    >
                      {item.is_active ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                      {item.is_active ? 'Deactivate' : 'Activate'}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        deleteRecord('website_content', item.id, 'content entry')
                      }
                      className="inline-flex items-center gap-2 rounded-lg border border-red-100 px-4 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4" />
                      Delete
                    </button>
                  </div>
                </div>
              ))}
              {!content.length && (
                <div className={`${card} p-10 text-center text-sm text-gray-500 lg:col-span-2`}>
                  No website content found.
                </div>
              )}
            </div>
          )}

          {section === 'reviews' && (
            <div className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-3">
                <div className={`${card} p-5`}>
                  <p className="text-sm text-gray-500">Total Reviews</p>
                  <p className="mt-2 text-2xl font-semibold text-gray-800">
                    {reviews.length}
                  </p>
                </div>
                <div className={`${card} p-5`}>
                  <p className="text-sm text-gray-500">Visible Reviews</p>
                  <p className="mt-2 text-2xl font-semibold text-green-700">
                    {reviews.filter((review) => review.is_visible).length}
                  </p>
                </div>
                <div className={`${card} p-5`}>
                  <p className="text-sm text-gray-500">Hidden Reviews</p>
                  <p className="mt-2 text-2xl font-semibold text-amber-700">
                    {reviews.filter((review) => !review.is_visible).length}
                  </p>
                </div>
              </div>

              {reviews.map((review) => (
                <div key={review.id} className={`${card} p-5`}>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="font-semibold text-gray-800">
                        {review.customer_name}
                      </h3>
                      <p className="text-xs text-gray-500">
                        {review.customer_email || 'Email not provided'}
                      </p>
                      <p className="mt-2 text-sm font-medium text-[#8b704e]">
                        {review.product_name}
                      </p>
                    </div>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        review.is_visible
                          ? 'bg-green-50 text-green-700'
                          : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      {review.is_visible ? 'Visible' : 'Hidden'}
                    </span>
                  </div>

                  <div className="mt-3 flex items-center gap-1">
                    {Array.from({ length: 5 }, (_, index) => (
                      <Star
                        key={index}
                        className={`h-4 w-4 ${
                          index < review.rating
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                    <span className="ml-2 text-xs text-gray-500">
                      {review.rating}/5
                    </span>
                  </div>

                  <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-gray-600">
                    {review.review_text}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <p className="text-xs text-gray-400">
                      Submitted: {dateLabel(review.created_at)}
                    </p>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => toggleReview(review)}
                        className={buttonSecondary}
                      >
                        {review.is_visible ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                        {review.is_visible ? 'Hide Review' : 'Show Review'}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          deleteRecord('product_reviews', review.id, 'review')
                        }
                        className="inline-flex items-center gap-2 rounded-lg border border-red-100 px-4 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {!reviews.length && (
                <div className={`${card} p-10 text-center text-sm text-gray-500`}>
                  No customer reviews have been added yet. Reviews will appear here once they are stored in the database.
                </div>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}
