export interface ListBrandingDropsItemConfigFormatAuction {
	startCents: number;
	preBids: boolean;
	endsAt: string;
}
export function ListBrandingDropsItemConfigFormatAuctionFromJSON(json: any): ListBrandingDropsItemConfigFormatAuction {
	return ListBrandingDropsItemConfigFormatAuctionFromJSONTyped(json, false);
}
export function ListBrandingDropsItemConfigFormatAuctionFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBrandingDropsItemConfigFormatAuction {
	if (json == null) return json;
	return {
		'startCents': json['startCents'],
		'preBids': json['preBids'],
		'endsAt': json['endsAt'],
	};
}
export function ListBrandingDropsItemConfigFormatAuctionToJSON(value?: ListBrandingDropsItemConfigFormatAuction | null): any {
	if (value == null) return value;
	return {
		'startCents': value.startCents,
		'preBids': value.preBids,
		'endsAt': value.endsAt,
	};
}
