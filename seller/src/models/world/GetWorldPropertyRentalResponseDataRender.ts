import { exists } from '../../runtime.ts';
import { GetWorldPropertyRentalResponseDataRenderShop, GetWorldPropertyRentalResponseDataRenderShopFromJSON, GetWorldPropertyRentalResponseDataRenderShopToJSON } from './GetWorldPropertyRentalResponseDataRenderShop.ts';
export interface GetWorldPropertyRentalResponseDataRender {
	/** Plot index on its street (side and slot); null draws the whole street. */
	plotIndex?: number | null;
	streetPlots: number;
	theme?: string | null;
	shop?: GetWorldPropertyRentalResponseDataRenderShop | null;
}
export function GetWorldPropertyRentalResponseDataRenderFromJSON(json: any): GetWorldPropertyRentalResponseDataRender {
	return GetWorldPropertyRentalResponseDataRenderFromJSONTyped(json, false);
}
export function GetWorldPropertyRentalResponseDataRenderFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPropertyRentalResponseDataRender {
	if (json == null) return json;
	return {
		'plotIndex': json['plotIndex'] ?? undefined,
		'streetPlots': json['streetPlots'],
		'theme': json['theme'] ?? undefined,
		'shop': !exists(json, 'shop') ? undefined : GetWorldPropertyRentalResponseDataRenderShopFromJSON(json['shop']),
	};
}
export function GetWorldPropertyRentalResponseDataRenderToJSON(value?: GetWorldPropertyRentalResponseDataRender | null): any {
	if (value == null) return value;
	return {
		'plotIndex': value.plotIndex,
		'streetPlots': value.streetPlots,
		'theme': value.theme,
		'shop': GetWorldPropertyRentalResponseDataRenderShopToJSON(value.shop),
	};
}
