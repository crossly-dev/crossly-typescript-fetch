import { exists } from '../../runtime.ts';
import { GetVaultMarketIndexResponseHistory, GetVaultMarketIndexResponseHistoryFromJSON, GetVaultMarketIndexResponseHistoryToJSON } from './GetVaultMarketIndexResponseHistory.ts';
import { GetVaultMarketIndexResponseLastClose, GetVaultMarketIndexResponseLastCloseFromJSON, GetVaultMarketIndexResponseLastCloseToJSON } from './GetVaultMarketIndexResponseLastClose.ts';
import { GetVaultMarketIndexResponseNow, GetVaultMarketIndexResponseNowFromJSON, GetVaultMarketIndexResponseNowToJSON } from './GetVaultMarketIndexResponseNow.ts';
export interface GetVaultMarketIndexResponse {
	history: Array<GetVaultMarketIndexResponseHistory>;
	now: GetVaultMarketIndexResponseNow;
	slug: string;
	name: string;
	description?: string | null;
	kind: GetVaultMarketIndexResponseKindEnum;
	weighting: GetVaultMarketIndexResponseWeightingEnum;
	label: string;
	baseValue: number;
	isPublic: boolean;
	mine: boolean;
	keys: number;
	keysPriced: number;
	value?: number | null;
	changeBps?: number | null;
	notice?: string | null;
	lastClose?: GetVaultMarketIndexResponseLastClose | null;
	methodVersion: string;
	inceptionDay?: string | null;
	rebalancedAt?: string | null;
	halted: boolean;
	retiredAt?: string | null;
}
export enum GetVaultMarketIndexResponseKindEnum {
	Custom = 'custom',
	Brand = 'brand',
	Category = 'category',
	Segment = 'segment',
	Curated = 'curated',
	Composite = 'composite'
}/**
*/
export enum GetVaultMarketIndexResponseWeightingEnum {
	Mark = 'mark',
	Equal = 'equal',
	VaultCap = 'vault_cap',
	Turnover = 'turnover'
}
export function GetVaultMarketIndexResponseFromJSON(json: any): GetVaultMarketIndexResponse {
	return GetVaultMarketIndexResponseFromJSONTyped(json, false);
}
export function GetVaultMarketIndexResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketIndexResponse {
	if (json == null) return json;
	return {
		'history': ((json['history'] as Array<any>).map(GetVaultMarketIndexResponseHistoryFromJSON)),
		'now': GetVaultMarketIndexResponseNowFromJSON(json['now']),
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
		'lastClose': !exists(json, 'lastClose') ? undefined : GetVaultMarketIndexResponseLastCloseFromJSON(json['lastClose']),
		'methodVersion': json['methodVersion'],
		'inceptionDay': json['inceptionDay'] ?? undefined,
		'rebalancedAt': json['rebalancedAt'] ?? undefined,
		'halted': json['halted'],
		'retiredAt': json['retiredAt'] ?? undefined,
	};
}
export function GetVaultMarketIndexResponseToJSON(value?: GetVaultMarketIndexResponse | null): any {
	if (value == null) return value;
	return {
		'history': ((value.history as Array<any>).map(GetVaultMarketIndexResponseHistoryToJSON)),
		'now': GetVaultMarketIndexResponseNowToJSON(value.now),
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
		'lastClose': GetVaultMarketIndexResponseLastCloseToJSON(value.lastClose),
		'methodVersion': value.methodVersion,
		'inceptionDay': value.inceptionDay,
		'rebalancedAt': value.rebalancedAt,
		'halted': value.halted,
		'retiredAt': value.retiredAt,
	};
}
