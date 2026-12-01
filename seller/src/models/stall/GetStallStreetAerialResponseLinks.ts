/** "Go to street": the Worlds app first, the web world as the fallback. */
export interface GetStallStreetAerialResponseLinks {
	app: string;
	web: string;
}
export function GetStallStreetAerialResponseLinksFromJSON(json: any): GetStallStreetAerialResponseLinks {
	return GetStallStreetAerialResponseLinksFromJSONTyped(json, false);
}
export function GetStallStreetAerialResponseLinksFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStallStreetAerialResponseLinks {
	if (json == null) return json;
	return {
		'app': json['app'],
		'web': json['web'],
	};
}
export function GetStallStreetAerialResponseLinksToJSON(value?: GetStallStreetAerialResponseLinks | null): any {
	if (value == null) return value;
	return {
		'app': value.app,
		'web': value.web,
	};
}
