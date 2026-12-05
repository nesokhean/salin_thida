export const copyText = async (text) => {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text)
      return true
    } catch {
      // Fall back to the legacy copy command below.
    }
  }

  try {
    const textarea = document.createElement('textarea')
    textarea.value = text
    textarea.setAttribute('readonly', '')
    textarea.style.position = 'fixed'
    textarea.style.top = '0'
    textarea.style.left = '-9999px'
    textarea.style.opacity = '0'
    document.body.appendChild(textarea)
    textarea.focus()
    textarea.select()
    textarea.setSelectionRange(0, textarea.value.length)
    const copied = document.execCommand('copy')
    document.body.removeChild(textarea)
    return copied
  } catch {
    return false
  }
}

export const shareInvitation = async ({ title, text, url }) => {
  if (typeof navigator.share === 'function') {
    try {
      await navigator.share({ title, text, url })
      return 'shared'
    } catch (error) {
      if (error?.name === 'AbortError') return 'cancelled'
    }
  }

  const copied = await copyText(url)
  return copied ? 'copied' : 'failed'
}

const messengerLink = (url) => {
  const appId = import.meta.env.VITE_FACEBOOK_APP_ID

  if (appId) {
    return `https://www.facebook.com/dialog/send?app_id=${encodeURIComponent(appId)}&link=${encodeURIComponent(url)}&redirect_uri=${encodeURIComponent(url)}`
  }

  if (/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)) {
    return `fb-messenger://share/?link=${encodeURIComponent(url)}`
  }

  return ''
}

export const buildShareLinks = (url, text) => {
  const encodedUrl = encodeURIComponent(url)
  const encodedText = encodeURIComponent(text)

  return {
    telegram: `https://t.me/share/url?url=${encodedUrl}&text=${encodedText}`,
    whatsapp: `https://wa.me/?text=${encodeURIComponent(`${text}\n${url}`)}`,
    messenger: messengerLink(url),
  }
}
