import { exists } from '../../runtime.ts';
import { GetBreakResponseDataDraw, GetBreakResponseDataDrawFromJSON, GetBreakResponseDataDrawToJSON } from './GetBreakResponseDataDraw.ts';
import { GetBreakResponseDataSeller, GetBreakResponseDataSellerFromJSON, GetBreakResponseDataSellerToJSON } from './GetBreakResponseDataSeller.ts';
import { GetBreakResponseDataSpots, GetBreakResponseDataSpotsFromJSON, GetBreakResponseDataSpotsToJSON } from './GetBreakResponseDataSpots.ts';
export interface GetBreakResponseData {
	spots: Array<GetBreakResponseDataSpots>;
	id: string;
	title: string;
	product?: string | null;
	format: string;
	status: string;
	slug?: string | null;
	priceCents: number;
	streamId?: string | null;
	seller: GetBreakResponseDataSeller;
	spotsLeft: number;
	/** sha256(seed), published when the break opened. */
	seedCommit: string;
	/** Revealed at the draw (random breaks only). */
	seed?: string | null;
	/** For checking the draw: the k-th paid entry → the spot position it got. */
	draw?: Array<GetBreakResponseDataDraw> | null;
	createdAt: string;
	assignedAt?: string | null;
}
export function GetBreakResponseDataFromJSON(json: any): GetBreakResponseData {
	return GetBreakResponseDataFromJSONTyped(json, false);
}
export function GetBreakResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBreakResponseData {
	if (json == null) return json;
	return {
		'spots': ((json['spots'] as Array<any>).map(GetBreakResponseDataSpotsFromJSON)),
		'id': json['id'],
		'title': json['title'],
		'product': json['product'] ?? undefined,
		'format': json['format'],
		'status': json['status'],
		'slug': json['slug'] ?? undefined,
		'priceCents': json['priceCents'],
		'streamId': json['streamId'] ?? undefined,
		'seller': GetBreakResponseDataSellerFromJSON(json['seller']),
		'spotsLeft': json['spotsLeft'],
		'seedCommit': json['seedCommit'],
		'seed': json['seed'] ?? undefined,
		'draw': !exists(json, 'draw') ? undefined : (json['draw'] === null ? null : (json['draw'] as Array<any>).map(GetBreakResponseDataDrawFromJSON)),
		'createdAt': json['createdAt'],
		'assignedAt': json['assignedAt'] ?? undefined,
	};
}
export function GetBreakResponseDataToJSON(value?: GetBreakResponseData | null): any {
	if (value == null) return value;
	return {
		'spots': ((value.spots as Array<any>).map(GetBreakResponseDataSpotsToJSON)),
		'id': value.id,
		'title': value.title,
		'product': value.product,
		'format': value.format,
		'status': value.status,
		'slug': value.slug,
		'priceCents': value.priceCents,
		'streamId': value.streamId,
		'seller': GetBreakResponseDataSellerToJSON(value.seller),
		'spotsLeft': value.spotsLeft,
		'seedCommit': value.seedCommit,
		'seed': value.seed,
		'draw': value.draw === undefined ? undefined : (value.draw === null ? null : (value.draw as Array<any>).map(GetBreakResponseDataDrawToJSON)),
		'createdAt': value.createdAt,
		'assignedAt': value.assignedAt,
	};
}
