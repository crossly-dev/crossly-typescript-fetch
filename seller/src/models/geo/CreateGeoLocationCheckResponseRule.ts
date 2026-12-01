export interface CreateGeoLocationCheckResponseRule {
	kind: string;
	country?: string;
	state?: string;
	group?: CreateGeoLocationCheckResponseRuleGroupEnum;
	level?: CreateGeoLocationCheckResponseRuleLevelEnum;
	code?: string;
	label?: string | null;
	match?: string;
	value?: string;
	from?: string;
	to?: string;
	_class?: string;
}
export enum CreateGeoLocationCheckResponseRuleGroupEnum {
	AkHi = 'US_AK_HI',
	Territories = 'US_TERRITORIES',
	Military = 'US_MILITARY',
	Contiguous = 'US_CONTIGUOUS'
}/**
*/
export enum CreateGeoLocationCheckResponseRuleLevelEnum {
	Csa = 'csa',
	Cbsa = 'cbsa'
}
export function CreateGeoLocationCheckResponseRuleFromJSON(json: any): CreateGeoLocationCheckResponseRule {
	return CreateGeoLocationCheckResponseRuleFromJSONTyped(json, false);
}
export function CreateGeoLocationCheckResponseRuleFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateGeoLocationCheckResponseRule {
	if (json == null) return json;
	return {
		'kind': json['kind'],
		'country': json['country'] ?? undefined,
		'state': json['state'] ?? undefined,
		'group': json['group'] ?? undefined,
		'level': json['level'] ?? undefined,
		'code': json['code'] ?? undefined,
		'label': json['label'] ?? undefined,
		'match': json['match'] ?? undefined,
		'value': json['value'] ?? undefined,
		'from': json['from'] ?? undefined,
		'to': json['to'] ?? undefined,
		'_class': json['class'] ?? undefined,
	};
}
export function CreateGeoLocationCheckResponseRuleToJSON(value?: CreateGeoLocationCheckResponseRule | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
		'country': value.country,
		'state': value.state,
		'group': value.group,
		'level': value.level,
		'code': value.code,
		'label': value.label,
		'match': value.match,
		'value': value.value,
		'from': value.from,
		'to': value.to,
		'class': value._class,
	};
}
