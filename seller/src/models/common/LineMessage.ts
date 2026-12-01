export interface LineMessage {
	/** 1-based line in the source, when there is one. */
	line?: number | null;
	message: string;
}
export function LineMessageFromJSON(json: any): LineMessage {
	return LineMessageFromJSONTyped(json, false);
}
export function LineMessageFromJSONTyped(json: any, ignoreDiscriminator: boolean): LineMessage {
	if (json == null) return json;
	return {
		'line': json['line'] ?? undefined,
		'message': json['message'],
	};
}
export function LineMessageToJSON(value?: LineMessage | null): any {
	if (value == null) return value;
	return {
		'line': value.line,
		'message': value.message,
	};
}
