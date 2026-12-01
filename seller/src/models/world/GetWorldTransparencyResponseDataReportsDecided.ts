export interface GetWorldTransparencyResponseDataReportsDecided {
	actioned: number;
	dismissed: number;
	open: number;
}
export function GetWorldTransparencyResponseDataReportsDecidedFromJSON(json: any): GetWorldTransparencyResponseDataReportsDecided {
	return GetWorldTransparencyResponseDataReportsDecidedFromJSONTyped(json, false);
}
export function GetWorldTransparencyResponseDataReportsDecidedFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldTransparencyResponseDataReportsDecided {
	if (json == null) return json;
	return {
		'actioned': json['actioned'],
		'dismissed': json['dismissed'],
		'open': json['open'],
	};
}
export function GetWorldTransparencyResponseDataReportsDecidedToJSON(value?: GetWorldTransparencyResponseDataReportsDecided | null): any {
	if (value == null) return value;
	return {
		'actioned': value.actioned,
		'dismissed': value.dismissed,
		'open': value.open,
	};
}
