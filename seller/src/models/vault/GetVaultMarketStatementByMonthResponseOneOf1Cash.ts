export interface GetVaultMarketStatementByMonthResponseOneOf1Cash {
	quoted: boolean;
	note?: string;
	readAt?: string;
	status?: string;
	usdCents?: number;
	cbxBaseUnits?: string;
	cbxValueCents?: number;
	label?: string;
}
export function GetVaultMarketStatementByMonthResponseOneOf1CashFromJSON(json: any): GetVaultMarketStatementByMonthResponseOneOf1Cash {
	return GetVaultMarketStatementByMonthResponseOneOf1CashFromJSONTyped(json, false);
}
export function GetVaultMarketStatementByMonthResponseOneOf1CashFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketStatementByMonthResponseOneOf1Cash {
	if (json == null) return json;
	return {
		'quoted': json['quoted'],
		'note': json['note'] ?? undefined,
		'readAt': json['readAt'] ?? undefined,
		'status': json['status'] ?? undefined,
		'usdCents': json['usdCents'] ?? undefined,
		'cbxBaseUnits': json['cbxBaseUnits'] ?? undefined,
		'cbxValueCents': json['cbxValueCents'] ?? undefined,
		'label': json['label'] ?? undefined,
	};
}
export function GetVaultMarketStatementByMonthResponseOneOf1CashToJSON(value?: GetVaultMarketStatementByMonthResponseOneOf1Cash | null): any {
	if (value == null) return value;
	return {
		'quoted': value.quoted,
		'note': value.note,
		'readAt': value.readAt,
		'status': value.status,
		'usdCents': value.usdCents,
		'cbxBaseUnits': value.cbxBaseUnits,
		'cbxValueCents': value.cbxValueCents,
		'label': value.label,
	};
}
