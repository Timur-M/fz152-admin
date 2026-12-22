const BASE = 36
const TMIN = 1
const TMAX = 26
const SKEW = 38
const DAMP = 700
const INITIAL_BIAS = 72
const INITIAL_N = 128
const DELIMITER = '-'

function adapt(delta, numPoints, firstTime) {
    let value = firstTime ? Math.floor(delta / DAMP) : delta >> 1
    value += Math.floor(value / numPoints)
    let k = 0
    while (value > ((BASE - TMIN) * TMAX) >> 1) {
        value = Math.floor(value / (BASE - TMIN))
        k += BASE
    }
    return k + Math.floor(((BASE - TMIN + 1) * value) / (value + SKEW))
}

function decodeDigit(code) {
    if (code >= 48 && code <= 57) return code - 22
    if (code >= 65 && code <= 90) return code - 65
    if (code >= 97 && code <= 122) return code - 97
    return BASE
}

function decodeLabel(input) {
    const basicEnd = input.lastIndexOf(DELIMITER)
    const output = []
    const start = basicEnd > 0 ? basicEnd : 0
    for (let i = 0; i < start; i++) {
        const code = input.charCodeAt(i)
        if (code >= 0x80) return input
        output.push(code)
    }

    let n = INITIAL_N
    let index = 0
    let bias = INITIAL_BIAS
    let pos = start > 0 ? start + 1 : 0

    while (pos < input.length) {
        const oldIndex = index
        let weight = 1
        for (let k = BASE; ; k += BASE) {
            if (pos >= input.length) return input
            const digit = decodeDigit(input.charCodeAt(pos++))
            if (digit >= BASE) return input
            index += digit * weight
            const threshold = k <= bias ? TMIN : k >= bias + TMAX ? TMAX : k - bias
            if (digit < threshold) break
            weight *= BASE - threshold
        }
        const length = output.length + 1
        bias = adapt(index - oldIndex, length, oldIndex === 0)
        n += Math.floor(index / length)
        index %= length
        output.splice(index, 0, n)
        index++
    }

    return String.fromCodePoint(...output)
}

function unicodeHost(host) {
    return host.split('.').map((label) => {
        const lower = label.toLowerCase()
        if (!lower.startsWith('xn--')) return label
        return decodeLabel(lower.slice(4))
    }).join('.')
}

export function readableUrl(value) {
    if (!value) return ''
    const raw = String(value).trim()
    const hasScheme = /^[a-z][a-z0-9+.-]*:\/\//i.test(raw)
    try {
        const url = new URL(hasScheme ? raw : `https://${raw}`)
        const host = unicodeHost(url.hostname)
        if (host === url.hostname) return raw
        const port = url.port ? `:${url.port}` : ''
        const rest = `${url.pathname}${url.search}${url.hash}`
        const shown = `${url.protocol}//${host}${port}${rest === '/' ? '/' : rest}`
        return hasScheme ? shown : shown.replace(/^https?:\/\//i, '')
    } catch {
        return raw
    }
}
