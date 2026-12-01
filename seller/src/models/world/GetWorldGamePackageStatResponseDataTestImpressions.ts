export interface GetWorldGamePackageStatResponseDataTestImpressions {
	granted: number;
	served: number;
	done: boolean;
}
export function GetWorldGamePackageStatResponseDataTestImpressionsFromJSON(json: any): GetWorldGamePackageStatResponseDataTestImpressions {
	return GetWorldGamePackageStatResponseDataTestImpressionsFromJSONTyped(json, false);
}
export function GetWorldGamePackageStatResponseDataTestImpressionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldGamePackageStatResponseDataTestImpressions {
	if (json == null) return json;
	return {
		'granted': json['granted'],
		'served': json['served'],
		'done': json['done'],
	};
}
export function GetWorldGamePackageStatResponseDataTestImpressionsToJSON(value?: GetWorldGamePackageStatResponseDataTestImpressions | null): any {
	if (value == null) return value;
	return {
		'granted': value.granted,
		'served': value.served,
		'done': value.done,
	};
}
