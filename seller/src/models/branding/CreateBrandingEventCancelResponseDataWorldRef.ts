export interface CreateBrandingEventCancelResponseDataWorldRef {
	kind: string;
	id: string;
}
export function CreateBrandingEventCancelResponseDataWorldRefFromJSON(json: any): CreateBrandingEventCancelResponseDataWorldRef {
	return CreateBrandingEventCancelResponseDataWorldRefFromJSONTyped(json, false);
}
export function CreateBrandingEventCancelResponseDataWorldRefFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBrandingEventCancelResponseDataWorldRef {
	if (json == null) return json;
	return {
		'kind': json['kind'],
		'id': json['id'],
	};
}
export function CreateBrandingEventCancelResponseDataWorldRefToJSON(value?: CreateBrandingEventCancelResponseDataWorldRef | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
		'id': value.id,
	};
}
