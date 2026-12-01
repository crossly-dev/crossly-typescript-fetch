import { exists } from '../../runtime.ts';
import { GetBuyerVaultMarketIndexResponseHistory, GetBuyerVaultMarketIndexResponseHistoryFromJSON, GetBuyerVaultMarketIndexResponseHistoryToJSON } from './GetBuyerVaultMarketIndexResponseHistory.ts';
import { GetBuyerVaultMarketIndexResponseLastClose, GetBuyerVaultMarketIndexResponseLastCloseFromJSON, GetBuyerVaultMarketIndexResponseLastCloseToJSON } from './GetBuyerVaultMarketIndexResponseLastClose.ts';
import { GetBuyerVaultMarketIndexResponseNow, GetBuyerVaultMarketIndexResponseNowFromJSON, GetBuyerVaultMarketIndexResponseNowToJSON } from './GetBuyerVaultMarketIndexResponseNow.ts';
export interface GetBuyerVaultMarketIndexResponse {
	history: Array<GetBuyerVaultMarketIndexResponseHistory>;
	now: GetBuyerVaultMarketIndexResponseNow;
	slug: string;
	name: string;
	description?: string | null;
	kind: GetBuyerVaultMarketIndexResponseKindEnum;
	weighting: GetBuyerVaultMarketIndexResponseWeightingEnum;
	label: string;
	baseValue: number;
	isPublic: boolean;
	mine: boolean;
	keys: number;
	keysPriced: number;
	value?: number | null;
	changeBps?: number | null;
	notice?: string | null;
	lastClose?: GetBuyerVaultMarketIndexResponseLastClose | null;
	methodVersion: string;
	inceptionDay?: string | null;
	rebalancedAt?: string | null;
	halted: boolean;
	retiredAt?: string | null;
}
export enum GetBuyerVaultMarketIndexResponseKindEnum {
	Custom = 'custom',
	Brand = 'brand',
	Category = 'category',
	Segment = 'segment',
	Curated = 'curated',
	Composite = 'composite'
}/**
*/
export enum GetBuyerVaultMarketIndexResponseWeightingEnum {
	Mark = 'mark',
	Equal = 'equal',
	VaultCap = 'vault_cap',
	Turnover = 'turnover'
}
export function GetBuyerVaultMarketIndexResponseFromJSON(json: any): GetBuyerVaultMarketIndexResponse {
	return GetBuyerVaultMarketIndexResponseFromJSONTyped(json, false);
}
export function GetBuyerVaultMarketIndexResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketIndexResponse {
	if (json == null) return json;
	return {
		'history': ((json['history'] as Array<any>).map(GetBuyerVaultMarketIndexResponseHistoryFromJSON)),
		'now': GetBuyerVaultMarketIndexResponseNowFromJSON(json['now']),
		'slug': json['slug'],
		'name': json['name'],
		'description': json['description'] ?? undefined,
		'kind': json['kind'],
		'weighting': json['weighting'],
		'label': json['label'],
		'baseValue': json['baseValue'],
		'isPublic': json['isPublic'],
		'mine': json['mine'],
		'keys': json['keys'],
		'keysPriced': json['keysPriced'],
		'value': json['value'] ?? undefined,
		'changeBps': json['changeBps'] ?? undefined,
		'notice': json['notice'] ?? undefined,
		'lastClose': !exists(json, 'lastClose') ? undefined : GetBuyerVaultMarketIndexResponseLastCloseFromJSON(json['lastClose']),
		'methodVersion': json['methodVersion'],
		'inceptionDay': json['inceptionDay'] ?? undefined,
		'rebalancedAt': json['rebalancedAt'] ?? undefined,
		'halted': json['halted'],
		'retiredAt': json['retiredAt'] ?? undefined,
	};
}
export function GetBuyerVaultMarketIndexResponseToJSON(value?: GetBuyerVaultMarketIndexResponse | null): any {
	if (value == null) return value;
	return {
		'history': ((value.history as Array<any>).map(GetBuyerVaultMarketIndexResponseHistoryToJSON)),
		'now': GetBuyerVaultMarketIndexResponseNowToJSON(value.now),
		'slug': value.slug,
		'name': value.name,
		'description': value.description,
		'kind': value.kind,
		'weighting': value.weighting,
		'label': value.label,
		'baseValue': value.baseValue,
		'isPublic': value.isPublic,
		'mine': value.mine,
		'keys': value.keys,
		'keysPriced': value.keysPriced,
		'value': value.value,
		'changeBps': value.changeBps,
		'notice': value.notice,
		'lastClose': GetBuyerVaultMarketIndexResponseLastCloseToJSON(value.lastClose),
		'methodVersion': value.methodVersion,
		'inceptionDay': value.inceptionDay,
		'rebalancedAt': value.rebalancedAt,
		'halted': value.halted,
		'retiredAt': value.retiredAt,
	};
}
