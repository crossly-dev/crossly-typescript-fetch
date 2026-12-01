import { exists } from '../../runtime.ts';
import { NameSlug2, NameSlug2FromJSON, NameSlug2ToJSON } from '../common/NameSlug2.ts';
export interface ListDropMineItemSeller {
	name: string;
	shop?: NameSlug2 | null;
}
export function ListDropMineItemSellerFromJSON(json: any): ListDropMineItemSeller {
	return ListDropMineItemSellerFromJSONTyped(json, false);
}
export function ListDropMineItemSellerFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListDropMineItemSeller {
	if (json == null) return json;
	return {
		'name': json['name'],
		'shop': !exists(json, 'shop') ? undefined : NameSlug2FromJSON(json['shop']),
	};
}
export function ListDropMineItemSellerToJSON(value?: ListDropMineItemSeller | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'shop': NameSlug2ToJSON(value.shop),
	};
}
