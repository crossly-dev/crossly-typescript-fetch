import { ListCreatorCreationsItemEarnings, ListCreatorCreationsItemEarningsFromJSON, ListCreatorCreationsItemEarningsToJSON } from './ListCreatorCreationsItemEarnings.ts';
export interface GetCreatorCreationResponseDataSales {
	count: number;
	earnings: Array<ListCreatorCreationsItemEarnings>;
	/** Cards sold only in boosters earn at set level (risk §8.4): said here, never a fake zero. */
	note?: string | null;
}
export function GetCreatorCreationResponseDataSalesFromJSON(json: any): GetCreatorCreationResponseDataSales {
	return GetCreatorCreationResponseDataSalesFromJSONTyped(json, false);
}
export function GetCreatorCreationResponseDataSalesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorCreationResponseDataSales {
	if (json == null) return json;
	return {
		'count': json['count'],
		'earnings': ((json['earnings'] as Array<any>).map(ListCreatorCreationsItemEarningsFromJSON)),
		'note': json['note'] ?? undefined,
	};
}
export function GetCreatorCreationResponseDataSalesToJSON(value?: GetCreatorCreationResponseDataSales | null): any {
	if (value == null) return value;
	return {
		'count': value.count,
		'earnings': ((value.earnings as Array<any>).map(ListCreatorCreationsItemEarningsToJSON)),
		'note': value.note,
	};
}
