import { CreateWeb3CrosslistRequestOrdersComponents, CreateWeb3CrosslistRequestOrdersComponentsFromJSON, CreateWeb3CrosslistRequestOrdersComponentsToJSON } from './CreateWeb3CrosslistRequestOrdersComponents.ts';
export interface CreateWeb3CrosslistRequestOrders {
	marketplace: CreateWeb3CrosslistRequestOrdersMarketplaceEnum;
	components: CreateWeb3CrosslistRequestOrdersComponents;
	signature: string;
}
export enum CreateWeb3CrosslistRequestOrdersMarketplaceEnum {
	Crossly = 'crossly',
	Opensea = 'opensea'
}
export function CreateWeb3CrosslistRequestOrdersFromJSON(json: any): CreateWeb3CrosslistRequestOrders {
	return CreateWeb3CrosslistRequestOrdersFromJSONTyped(json, false);
}
export function CreateWeb3CrosslistRequestOrdersFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3CrosslistRequestOrders {
	if (json == null) return json;
	return {
		'marketplace': json['marketplace'],
		'components': CreateWeb3CrosslistRequestOrdersComponentsFromJSON(json['components']),
		'signature': json['signature'],
	};
}
export function CreateWeb3CrosslistRequestOrdersToJSON(value?: CreateWeb3CrosslistRequestOrders | null): any {
	if (value == null) return value;
	return {
		'marketplace': value.marketplace,
		'components': CreateWeb3CrosslistRequestOrdersComponentsToJSON(value.components),
		'signature': value.signature,
	};
}
