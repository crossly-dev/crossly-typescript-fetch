export interface MakerTaker {
	maker: number;
	taker: number;
}
export function MakerTakerFromJSON(json: any): MakerTaker {
	return MakerTakerFromJSONTyped(json, false);
}
export function MakerTakerFromJSONTyped(json: any, ignoreDiscriminator: boolean): MakerTaker {
	if (json == null) return json;
	return {
		'maker': json['maker'],
		'taker': json['taker'],
	};
}
export function MakerTakerToJSON(value?: MakerTaker | null): any {
	if (value == null) return value;
	return {
		'maker': value.maker,
		'taker': value.taker,
	};
}
