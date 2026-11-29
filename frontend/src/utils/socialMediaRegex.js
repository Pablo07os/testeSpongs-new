export function regexInstagram(text) {
	let value = String(text ?? "").trim()

	// Pasted URL: keep only the username part
	value = value.replace(/^(https?:\/\/)?(www\.)?instagram\.com\//i, "")
	value = value.split(/[/?#]/)[0]

	return value
		.replace(/^@+/, "")                 // remove leading @
		.replace(/[^a-zA-Z0-9._]/g, "")     // only letters, numbers, "." and "_"
		.slice(0, 30)                       // Instagram's max length
		.toLowerCase()                      // usernames are case-insensitive
}

export function regexWhatsapp(text) {
	let digits = String(text ?? "").replace(/\D/g, "")

	// Drop the country code if the user typed it (+55 ...)
	if (digits.startsWith("55") && digits.length > 11) {
		digits = digits.slice(2)
	}

	digits = digits.slice(0, 11)   // DDD (2) + up to 9 digits

	if (digits.length <= 2) return digits

	const ddd = digits.slice(0, 2)
	const rest = digits.slice(2)

	if (rest.length <= 4) return `${ddd} ${rest}`

	// 10 digits total (landline): 4-4 | 11 digits total (mobile): 5-4
	const split = digits.length === 11 ? 5 : 4
	return `${ddd} ${rest.slice(0, split)}-${rest.slice(split)}`
}

export function regexWebsite(text) {
	return String(text ?? "").trim().replace(/\s+/g, "")
}

export function normalizeWebsite(text) {
	let value = regexWebsite(text)
	if (!value) return ""

	if (!/^https?:\/\//i.test(value)) {
		value = "https://" + value
	}

	try {
		const url = new URL(value)

		const validProtocol = url.protocol === "http:" || url.protocol === "https:"
		const validHost = /^[a-z0-9-]+(\.[a-z0-9-]+)+$/i.test(url.hostname)

		return validProtocol && validHost ? url.href : ""
	} catch {
		return ""
	}
}
