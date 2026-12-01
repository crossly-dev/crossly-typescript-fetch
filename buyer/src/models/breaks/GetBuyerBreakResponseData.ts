import { exists } from '../../runtime.ts';
import { GetBuyerBreakResponseDataDraw, GetBuyerBreakResponseDataDrawFromJSON, GetBuyerBreakResponseDataDrawToJSON } from './GetBuyerBreakResponseDataDraw.ts';
import { GetBuyerBreakResponseDataSeller, GetBuyerBreakResponseDataSellerFromJSON, GetBuyerBreakResponseDataSellerToJSON } from './GetBuyerBreakResponseDataSeller.ts';
import { GetBuyerBreakResponseDataSpots, GetBuyerBreakResponseDataSpotsFromJSON, GetBuyerBreakResponseDataSpotsToJSON } from './GetBuyerBreakResponseDataSpots.ts';
export interface GetBuyerBreakResponseData {
	id: string;
	title: string;
	product?: string | null;
	format: string;
	status: string;
	slug?: string | null;
	priceCents: number;
	streamId?: string | null;
	seller: GetBuyerBreakResponseDataSeller;
	spots: Array<GetBuyerBreakResponseDataSpots>;
	spotsLeft: number;
	seedCommit: string;
	seed?: string | null;
	draw?: Array<GetBuyerBreakResponseDataDraw> | null;
	createdAt: string;
	assignedAt?: string | null;
}
export function GetBuyerBreakResponseDataFromJSON(json: any): GetBuyerBreakResponseData {
	return GetBuyerBreakResponseDataFromJSONTyped(json, false);
}
export function GetBuyerBreakResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerBreakResponseData {
	if (json == null) return json;
	return {
		'id': json['id'],
		'title': json['title'],
		'product': json['product'] ?? undefined,
		'format': json['format'],
		'status': json['status'],
		'slug': json['slug'] ?? undefined,
		'priceCents': json['priceCents'],
		'streamId': json['streamId'] ?? undefined,
		'seller': GetBuyerBreakResponseDataSellerFromJSON(json['seller']),
		'spots': ((json['spots'] as Array<any>).map(GetBuyerBreakResponseDataSpotsFromJSON)),
		'spotsLeft': json['spotsLeft'],
		'seedCommit': json['seedCommit'],
		'seed': json['seed'] ?? undefined,
		'draw': !exists(json, 'draw') ? undefined : (json['draw'] === null ? null : (json['draw'] as Array<any>).map(GetBuyerBreakResponseDataDrawFromJSON)),
		'createdAt': json['createdAt'],
		'assignedAt': json['assignedAt'] ?? undefined,
	};
}
export function GetBuyerBreakResponseDataToJSON(value?: GetBuyerBreakResponseData | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'title': value.title,
		'product': value.product,
		'format': value.format,
		'status': value.status,
		'slug': value.slug,
		'priceCents': value.priceCents,
		'streamId': value.streamId,
		'seller': GetBuyerBreakResponseDataSellerToJSON(value.seller),
		'spots': ((value.spots as Array<any>).map(GetBuyerBreakResponseDataSpotsToJSON)),
		'spotsLeft': value.spotsLeft,
		'seedCommit': value.seedCommit,
		'seed': value.seed,
		'draw': value.draw === undefined ? undefined : (value.draw === null ? null : (value.draw as Array<any>).map(GetBuyerBreakResponseDataDrawToJSON)),
		'createdAt': value.createdAt,
		'assignedAt': value.assignedAt,
	};
}
