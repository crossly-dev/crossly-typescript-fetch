export interface GetCreatorCardSetProgressResponseDataPrintRun {
	edition: number;
	landedCents: number;
	unitLandedCents: number;
	minMoq: number;
}
export function GetCreatorCardSetProgressResponseDataPrintRunFromJSON(json: any): GetCreatorCardSetProgressResponseDataPrintRun {
	return GetCreatorCardSetProgressResponseDataPrintRunFromJSONTyped(json, false);
}
export function GetCreatorCardSetProgressResponseDataPrintRunFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorCardSetProgressResponseDataPrintRun {
	if (json == null) return json;
	return {
		'edition': json['edition'],
		'landedCents': json['landedCents'],
		'unitLandedCents': json['unitLandedCents'],
		'minMoq': json['minMoq'],
	};
}
export function GetCreatorCardSetProgressResponseDataPrintRunToJSON(value?: GetCreatorCardSetProgressResponseDataPrintRun | null): any {
	if (value == null) return value;
	return {
		'edition': value.edition,
		'landedCents': value.landedCents,
		'unitLandedCents': value.unitLandedCents,
		'minMoq': value.minMoq,
	};
}
