import { GetBookResponseDataProgramsRentals, GetBookResponseDataProgramsRentalsFromJSON, GetBookResponseDataProgramsRentalsToJSON } from './GetBookResponseDataProgramsRentals.ts';
import { GetBookResponseDataProgramsTips, GetBookResponseDataProgramsTipsFromJSON, GetBookResponseDataProgramsTipsToJSON } from './GetBookResponseDataProgramsTips.ts';
/** Rentals, tips and the deposits held (BooksPrograms). Absent from payloads written before it existed. */
export interface GetBookResponseDataPrograms {
	rentals: GetBookResponseDataProgramsRentals;
	tips: GetBookResponseDataProgramsTips;
	giftCardLiabilityCents?: number | null;
}
export function GetBookResponseDataProgramsFromJSON(json: any): GetBookResponseDataPrograms {
	return GetBookResponseDataProgramsFromJSONTyped(json, false);
}
export function GetBookResponseDataProgramsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBookResponseDataPrograms {
	if (json == null) return json;
	return {
		'rentals': GetBookResponseDataProgramsRentalsFromJSON(json['rentals']),
		'tips': GetBookResponseDataProgramsTipsFromJSON(json['tips']),
		'giftCardLiabilityCents': json['giftCardLiabilityCents'] ?? undefined,
	};
}
export function GetBookResponseDataProgramsToJSON(value?: GetBookResponseDataPrograms | null): any {
	if (value == null) return value;
	return {
		'rentals': GetBookResponseDataProgramsRentalsToJSON(value.rentals),
		'tips': GetBookResponseDataProgramsTipsToJSON(value.tips),
		'giftCardLiabilityCents': value.giftCardLiabilityCents,
	};
}
