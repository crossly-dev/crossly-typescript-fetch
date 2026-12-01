export interface GetSpatialEmployeeConfigResponseDataConfigRules {
	when: GetSpatialEmployeeConfigResponseDataConfigRulesWhenEnum;
	/** Seconds of dwell before `lingered` counts. Ignored for other triggers. */
	afterSeconds?: number | null;
	_do: { [key: string]: any; };
}
export enum GetSpatialEmployeeConfigResponseDataConfigRulesWhenEnum {
	Entered = 'entered',
	Asked = 'asked',
	Lingered = 'lingered',
	Inspected = 'inspected',
	AddedToCart = 'added_to_cart',
	LeavingWithCart = 'leaving_with_cart'
}
export function GetSpatialEmployeeConfigResponseDataConfigRulesFromJSON(json: any): GetSpatialEmployeeConfigResponseDataConfigRules {
	return GetSpatialEmployeeConfigResponseDataConfigRulesFromJSONTyped(json, false);
}
export function GetSpatialEmployeeConfigResponseDataConfigRulesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialEmployeeConfigResponseDataConfigRules {
	if (json == null) return json;
	return {
		'when': json['when'],
		'afterSeconds': json['afterSeconds'] ?? undefined,
		'_do': json['do'],
	};
}
export function GetSpatialEmployeeConfigResponseDataConfigRulesToJSON(value?: GetSpatialEmployeeConfigResponseDataConfigRules | null): any {
	if (value == null) return value;
	return {
		'when': value.when,
		'afterSeconds': value.afterSeconds,
		'do': value._do,
	};
}
