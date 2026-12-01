export interface WorldResponseDataMessages {
	from: string;
	name: string;
	text: string;
	at: number;
}
export function WorldResponseDataMessagesFromJSON(json: any): WorldResponseDataMessages {
	return WorldResponseDataMessagesFromJSONTyped(json, false);
}
export function WorldResponseDataMessagesFromJSONTyped(json: any, ignoreDiscriminator: boolean): WorldResponseDataMessages {
	if (json == null) return json;
	return {
		'from': json['from'],
		'name': json['name'],
		'text': json['text'],
		'at': json['at'],
	};
}
export function WorldResponseDataMessagesToJSON(value?: WorldResponseDataMessages | null): any {
	if (value == null) return value;
	return {
		'from': value.from,
		'name': value.name,
		'text': value.text,
		'at': value.at,
	};
}
