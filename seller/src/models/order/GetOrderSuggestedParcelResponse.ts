export interface GetOrderSuggestedParcelResponse {
	/**
	 * How we arrived at the suggestion — drives the modal's default view. 'learned' = what this item shipped in its
	 * last shipments (audit4 D7: median weight, most-used box, at least 3 shipments).
	 */
	source: GetOrderSuggestedParcelResponseSourceEnum;
	/** With source 'learned': how many shipments it came from ("From your last N shipments"). */
	sampleSize?: number | null;
	presetId?: string | null;
	presetName?: string | null;
	lengthIn?: number | null;
	widthIn?: number | null;
	heightIn?: number | null;
	/** Parcel weight incl. box tare (box) or the item's own weight (item). */
	weightOz?: number | null;
}
export enum GetOrderSuggestedParcelResponseSourceEnum {
	None = 'none',
	Item = 'item',
	Learned = 'learned',
	Box = 'box'
}
export function GetOrderSuggestedParcelResponseFromJSON(json: any): GetOrderSuggestedParcelResponse {
	return GetOrderSuggestedParcelResponseFromJSONTyped(json, false);
}
export function GetOrderSuggestedParcelResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetOrderSuggestedParcelResponse {
	if (json == null) return json;
	return {
		'source': json['source'],
		'sampleSize': json['sampleSize'] ?? undefined,
		'presetId': json['presetId'] ?? undefined,
		'presetName': json['presetName'] ?? undefined,
		'lengthIn': json['lengthIn'] ?? undefined,
		'widthIn': json['widthIn'] ?? undefined,
		'heightIn': json['heightIn'] ?? undefined,
		'weightOz': json['weightOz'] ?? undefined,
	};
}
export function GetOrderSuggestedParcelResponseToJSON(value?: GetOrderSuggestedParcelResponse | null): any {
	if (value == null) return value;
	return {
		'source': value.source,
		'sampleSize': value.sampleSize,
		'presetId': value.presetId,
		'presetName': value.presetName,
		'lengthIn': value.lengthIn,
		'widthIn': value.widthIn,
		'heightIn': value.heightIn,
		'weightOz': value.weightOz,
	};
}
