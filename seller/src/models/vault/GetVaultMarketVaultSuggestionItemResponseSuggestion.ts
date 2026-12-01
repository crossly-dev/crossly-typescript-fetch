import { exists } from '../../runtime.ts';
import { GetVaultMarketVaultSuggestionItemResponseSuggestionFractionalize, GetVaultMarketVaultSuggestionItemResponseSuggestionFractionalizeFromJSON, GetVaultMarketVaultSuggestionItemResponseSuggestionFractionalizeToJSON } from './GetVaultMarketVaultSuggestionItemResponseSuggestionFractionalize.ts';
import { GetVaultMarketVaultSuggestionItemResponseSuggestionInstantExit, GetVaultMarketVaultSuggestionItemResponseSuggestionInstantExitFromJSON, GetVaultMarketVaultSuggestionItemResponseSuggestionInstantExitToJSON } from './GetVaultMarketVaultSuggestionItemResponseSuggestionInstantExit.ts';
import { GetVaultMarketVaultSuggestionItemResponseSuggestionMarket, GetVaultMarketVaultSuggestionItemResponseSuggestionMarketFromJSON, GetVaultMarketVaultSuggestionItemResponseSuggestionMarketToJSON } from './GetVaultMarketVaultSuggestionItemResponseSuggestionMarket.ts';
import { GetVaultMarketVaultSuggestionItemResponseSuggestionParts, GetVaultMarketVaultSuggestionItemResponseSuggestionPartsFromJSON, GetVaultMarketVaultSuggestionItemResponseSuggestionPartsToJSON } from './GetVaultMarketVaultSuggestionItemResponseSuggestionParts.ts';
import { GetVaultMarketVaultSuggestionItemResponseSuggestionVaultFee, GetVaultMarketVaultSuggestionItemResponseSuggestionVaultFeeFromJSON, GetVaultMarketVaultSuggestionItemResponseSuggestionVaultFeeToJSON } from './GetVaultMarketVaultSuggestionItemResponseSuggestionVaultFee.ts';
export interface GetVaultMarketVaultSuggestionItemResponseSuggestion {
	inventoryItemId: string;
	title?: string | null;
	imageUrl?: string | null;
	/** Units of the item not yet in the vault. */
	unitsToSend: number;
	bookKey: string;
	variantId: string;
	/** The condition it would go into the vault as (the seller can change it when sending). */
	condition: string;
	gradeKey?: string | null;
	market: GetVaultMarketVaultSuggestionItemResponseSuggestionMarket;
	instantExit: GetVaultMarketVaultSuggestionItemResponseSuggestionInstantExit;
	listPriceCents?: number | null;
	exitVsListBps?: number | null;
	exitBasis?: GetVaultMarketVaultSuggestionItemResponseSuggestionExitBasisEnum;
	daysListed?: number | null;
	vaultFee: GetVaultMarketVaultSuggestionItemResponseSuggestionVaultFee;
	score: number;
	strength: GetVaultMarketVaultSuggestionItemResponseSuggestionStrengthEnum;
	parts: GetVaultMarketVaultSuggestionItemResponseSuggestionParts;
	reasons: Array<string>;
	/** Where the market lives on the web (the buyer-side market page). */
	marketPath: string;
	fractionalize?: GetVaultMarketVaultSuggestionItemResponseSuggestionFractionalize | null;
}
export enum GetVaultMarketVaultSuggestionItemResponseSuggestionExitBasisEnum {
	Mark = 'mark',
	ListPrice = 'list_price'
}/**
*/
export enum GetVaultMarketVaultSuggestionItemResponseSuggestionStrengthEnum {
	Strong = 'strong',
	Good = 'good',
	WorthALook = 'worth_a_look'
}
export function GetVaultMarketVaultSuggestionItemResponseSuggestionFromJSON(json: any): GetVaultMarketVaultSuggestionItemResponseSuggestion {
	return GetVaultMarketVaultSuggestionItemResponseSuggestionFromJSONTyped(json, false);
}
export function GetVaultMarketVaultSuggestionItemResponseSuggestionFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketVaultSuggestionItemResponseSuggestion {
	if (json == null) return json;
	return {
		'inventoryItemId': json['inventoryItemId'],
		'title': json['title'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'unitsToSend': json['unitsToSend'],
		'bookKey': json['bookKey'],
		'variantId': json['variantId'],
		'condition': json['condition'],
		'gradeKey': json['gradeKey'] ?? undefined,
		'market': GetVaultMarketVaultSuggestionItemResponseSuggestionMarketFromJSON(json['market']),
		'instantExit': GetVaultMarketVaultSuggestionItemResponseSuggestionInstantExitFromJSON(json['instantExit']),
		'listPriceCents': json['listPriceCents'] ?? undefined,
		'exitVsListBps': json['exitVsListBps'] ?? undefined,
		'exitBasis': json['exitBasis'] ?? undefined,
		'daysListed': json['daysListed'] ?? undefined,
		'vaultFee': GetVaultMarketVaultSuggestionItemResponseSuggestionVaultFeeFromJSON(json['vaultFee']),
		'score': json['score'],
		'strength': json['strength'],
		'parts': GetVaultMarketVaultSuggestionItemResponseSuggestionPartsFromJSON(json['parts']),
		'reasons': json['reasons'],
		'marketPath': json['marketPath'],
		'fractionalize': !exists(json, 'fractionalize') ? undefined : GetVaultMarketVaultSuggestionItemResponseSuggestionFractionalizeFromJSON(json['fractionalize']),
	};
}
export function GetVaultMarketVaultSuggestionItemResponseSuggestionToJSON(value?: GetVaultMarketVaultSuggestionItemResponseSuggestion | null): any {
	if (value == null) return value;
	return {
		'inventoryItemId': value.inventoryItemId,
		'title': value.title,
		'imageUrl': value.imageUrl,
		'unitsToSend': value.unitsToSend,
		'bookKey': value.bookKey,
		'variantId': value.variantId,
		'condition': value.condition,
		'gradeKey': value.gradeKey,
		'market': GetVaultMarketVaultSuggestionItemResponseSuggestionMarketToJSON(value.market),
		'instantExit': GetVaultMarketVaultSuggestionItemResponseSuggestionInstantExitToJSON(value.instantExit),
		'listPriceCents': value.listPriceCents,
		'exitVsListBps': value.exitVsListBps,
		'exitBasis': value.exitBasis,
		'daysListed': value.daysListed,
		'vaultFee': GetVaultMarketVaultSuggestionItemResponseSuggestionVaultFeeToJSON(value.vaultFee),
		'score': value.score,
		'strength': value.strength,
		'parts': GetVaultMarketVaultSuggestionItemResponseSuggestionPartsToJSON(value.parts),
		'reasons': value.reasons,
		'marketPath': value.marketPath,
		'fractionalize': GetVaultMarketVaultSuggestionItemResponseSuggestionFractionalizeToJSON(value.fractionalize),
	};
}
