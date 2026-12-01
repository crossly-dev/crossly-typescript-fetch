/** HttpService (P6-4): domains server scripts call (`example.com`, `*.example.com`); recorded for review at publish. */
export interface GetWorldExperiencePlaceDraftResponseDataProjectWorldHttp {
	domains?: Array<string> | null;
}
export function GetWorldExperiencePlaceDraftResponseDataProjectWorldHttpFromJSON(json: any): GetWorldExperiencePlaceDraftResponseDataProjectWorldHttp {
	return GetWorldExperiencePlaceDraftResponseDataProjectWorldHttpFromJSONTyped(json, false);
}
export function GetWorldExperiencePlaceDraftResponseDataProjectWorldHttpFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperiencePlaceDraftResponseDataProjectWorldHttp {
	if (json == null) return json;
	return {
		'domains': json['domains'] ?? undefined,
	};
}
export function GetWorldExperiencePlaceDraftResponseDataProjectWorldHttpToJSON(value?: GetWorldExperiencePlaceDraftResponseDataProjectWorldHttp | null): any {
	if (value == null) return value;
	return {
		'domains': value.domains,
	};
}
