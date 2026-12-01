import { GetVaultMarketGemRateResponseItemGraders, GetVaultMarketGemRateResponseItemGradersFromJSON, GetVaultMarketGemRateResponseItemGradersToJSON } from './GetVaultMarketGemRateResponseItemGraders.ts';
export interface GetVaultMarketGemRateResponseCategory {
	label: string;
	derived: boolean;
	graders: Array<GetVaultMarketGemRateResponseItemGraders>;
	n: number;
	methodVersion: number;
}
export function GetVaultMarketGemRateResponseCategoryFromJSON(json: any): GetVaultMarketGemRateResponseCategory {
	return GetVaultMarketGemRateResponseCategoryFromJSONTyped(json, false);
}
export function GetVaultMarketGemRateResponseCategoryFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketGemRateResponseCategory {
	if (json == null) return json;
	return {
		'label': json['label'],
		'derived': json['derived'],
		'graders': ((json['graders'] as Array<any>).map(GetVaultMarketGemRateResponseItemGradersFromJSON)),
		'n': json['n'],
		'methodVersion': json['methodVersion'],
	};
}
export function GetVaultMarketGemRateResponseCategoryToJSON(value?: GetVaultMarketGemRateResponseCategory | null): any {
	if (value == null) return value;
	return {
		'label': value.label,
		'derived': value.derived,
		'graders': ((value.graders as Array<any>).map(GetVaultMarketGemRateResponseItemGradersToJSON)),
		'n': value.n,
		'methodVersion': value.methodVersion,
	};
}
