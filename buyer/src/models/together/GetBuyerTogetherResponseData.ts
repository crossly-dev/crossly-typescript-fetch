import { GetBuyerTogetherResponseDataItems, GetBuyerTogetherResponseDataItemsFromJSON, GetBuyerTogetherResponseDataItemsToJSON } from './GetBuyerTogetherResponseDataItems.ts';
import { GetBuyerTogetherResponseDataMembers, GetBuyerTogetherResponseDataMembersFromJSON, GetBuyerTogetherResponseDataMembersToJSON } from './GetBuyerTogetherResponseDataMembers.ts';
import { GetBuyerTogetherResponseDataMessages, GetBuyerTogetherResponseDataMessagesFromJSON, GetBuyerTogetherResponseDataMessagesToJSON } from './GetBuyerTogetherResponseDataMessages.ts';
export interface GetBuyerTogetherResponseData {
	id: string;
	code: string;
	name: string;
	isHost: boolean;
	endsAt: string;
	members: Array<GetBuyerTogetherResponseDataMembers>;
	items: Array<GetBuyerTogetherResponseDataItems>;
	messages: Array<GetBuyerTogetherResponseDataMessages>;
}
export function GetBuyerTogetherResponseDataFromJSON(json: any): GetBuyerTogetherResponseData {
	return GetBuyerTogetherResponseDataFromJSONTyped(json, false);
}
export function GetBuyerTogetherResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerTogetherResponseData {
	if (json == null) return json;
	return {
		'id': json['id'],
		'code': json['code'],
		'name': json['name'],
		'isHost': json['isHost'],
		'endsAt': json['endsAt'],
		'members': ((json['members'] as Array<any>).map(GetBuyerTogetherResponseDataMembersFromJSON)),
		'items': ((json['items'] as Array<any>).map(GetBuyerTogetherResponseDataItemsFromJSON)),
		'messages': ((json['messages'] as Array<any>).map(GetBuyerTogetherResponseDataMessagesFromJSON)),
	};
}
export function GetBuyerTogetherResponseDataToJSON(value?: GetBuyerTogetherResponseData | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'code': value.code,
		'name': value.name,
		'isHost': value.isHost,
		'endsAt': value.endsAt,
		'members': ((value.members as Array<any>).map(GetBuyerTogetherResponseDataMembersToJSON)),
		'items': ((value.items as Array<any>).map(GetBuyerTogetherResponseDataItemsToJSON)),
		'messages': ((value.messages as Array<any>).map(GetBuyerTogetherResponseDataMessagesToJSON)),
	};
}
