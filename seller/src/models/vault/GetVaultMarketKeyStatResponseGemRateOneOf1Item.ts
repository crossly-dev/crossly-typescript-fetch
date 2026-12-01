export interface GetVaultMarketKeyStatResponseGemRateOneOf1Item {
	label: string;
	derived: boolean;
	graders: Array<{ [key: string]: any; }>;
	n: number;
	methodVersion: number;
}
export function GetVaultMarketKeyStatResponseGemRateOneOf1ItemFromJSON(json: any): GetVaultMarketKeyStatResponseGemRateOneOf1Item {
	return GetVaultMarketKeyStatResponseGemRateOneOf1ItemFromJSONTyped(json, false);
}
export function GetVaultMarketKeyStatResponseGemRateOneOf1ItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketKeyStatResponseGemRateOneOf1Item {
	if (json == null) return json;
	return {
		'label': json['label'],
		'derived': json['derived'],
		'graders': json['graders'],
		'n': json['n'],
		'methodVersion': json['methodVersion'],
	};
}
export function GetVaultMarketKeyStatResponseGemRateOneOf1ItemToJSON(value?: GetVaultMarketKeyStatResponseGemRateOneOf1Item | null): any {
	if (value == null) return value;
	return {
		'label': value.label,
		'derived': value.derived,
		'graders': value.graders,
		'n': value.n,
		'methodVersion': value.methodVersion,
	};
}
