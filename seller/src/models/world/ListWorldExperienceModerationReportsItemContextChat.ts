export interface ListWorldExperienceModerationReportsItemContextChat {
	id: string;
	sub: string;
	/** Written by the reporter / by the reported player. */
	mine: boolean;
	target: boolean;
	raw: string;
	shown: string;
	at: string;
}
export function ListWorldExperienceModerationReportsItemContextChatFromJSON(json: any): ListWorldExperienceModerationReportsItemContextChat {
	return ListWorldExperienceModerationReportsItemContextChatFromJSONTyped(json, false);
}
export function ListWorldExperienceModerationReportsItemContextChatFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperienceModerationReportsItemContextChat {
	if (json == null) return json;
	return {
		'id': json['id'],
		'sub': json['sub'],
		'mine': json['mine'],
		'target': json['target'],
		'raw': json['raw'],
		'shown': json['shown'],
		'at': json['at'],
	};
}
export function ListWorldExperienceModerationReportsItemContextChatToJSON(value?: ListWorldExperienceModerationReportsItemContextChat | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'sub': value.sub,
		'mine': value.mine,
		'target': value.target,
		'raw': value.raw,
		'shown': value.shown,
		'at': value.at,
	};
}
