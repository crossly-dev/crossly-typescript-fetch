export interface ListCreatorItemWearablesItemTemplate {
	name: string;
	model: string;
	slot: string;
	panels: Array<string>;
}
export function ListCreatorItemWearablesItemTemplateFromJSON(json: any): ListCreatorItemWearablesItemTemplate {
	return ListCreatorItemWearablesItemTemplateFromJSONTyped(json, false);
}
export function ListCreatorItemWearablesItemTemplateFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCreatorItemWearablesItemTemplate {
	if (json == null) return json;
	return {
		'name': json['name'],
		'model': json['model'],
		'slot': json['slot'],
		'panels': json['panels'],
	};
}
export function ListCreatorItemWearablesItemTemplateToJSON(value?: ListCreatorItemWearablesItemTemplate | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'model': value.model,
		'slot': value.slot,
		'panels': value.panels,
	};
}
