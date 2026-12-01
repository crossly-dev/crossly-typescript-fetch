export interface UpdateWholesaleProfileRequestInvoiceSettings {
	prefix?: string;
	nextNumber?: number;
	autoSend?: boolean;
	reminderDays?: Array<number>;
	lateFeeBps?: number | null;
	statementDay?: number | null;
	defaultNetDays?: number;
	ccEmails?: Array<string>;
	earlyPayDiscountBps?: number | null;
	earlyPayDays?: number | null;
}
export function UpdateWholesaleProfileRequestInvoiceSettingsFromJSON(json: any): UpdateWholesaleProfileRequestInvoiceSettings {
	return UpdateWholesaleProfileRequestInvoiceSettingsFromJSONTyped(json, false);
}
export function UpdateWholesaleProfileRequestInvoiceSettingsFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWholesaleProfileRequestInvoiceSettings {
	if (json == null) return json;
	return {
		'prefix': json['prefix'] ?? undefined,
		'nextNumber': json['nextNumber'] ?? undefined,
		'autoSend': json['autoSend'] ?? undefined,
		'reminderDays': json['reminderDays'] ?? undefined,
		'lateFeeBps': json['lateFeeBps'] ?? undefined,
		'statementDay': json['statementDay'] ?? undefined,
		'defaultNetDays': json['defaultNetDays'] ?? undefined,
		'ccEmails': json['ccEmails'] ?? undefined,
		'earlyPayDiscountBps': json['earlyPayDiscountBps'] ?? undefined,
		'earlyPayDays': json['earlyPayDays'] ?? undefined,
	};
}
export function UpdateWholesaleProfileRequestInvoiceSettingsToJSON(value?: UpdateWholesaleProfileRequestInvoiceSettings | null): any {
	if (value == null) return value;
	return {
		'prefix': value.prefix,
		'nextNumber': value.nextNumber,
		'autoSend': value.autoSend,
		'reminderDays': value.reminderDays,
		'lateFeeBps': value.lateFeeBps,
		'statementDay': value.statementDay,
		'defaultNetDays': value.defaultNetDays,
		'ccEmails': value.ccEmails,
		'earlyPayDiscountBps': value.earlyPayDiscountBps,
		'earlyPayDays': value.earlyPayDays,
	};
}
