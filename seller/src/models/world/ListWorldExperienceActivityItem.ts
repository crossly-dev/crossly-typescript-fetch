import { exists } from '../../runtime.ts';
import { ListWorldCollaborationsItemInvitedBy, ListWorldCollaborationsItemInvitedByFromJSON, ListWorldCollaborationsItemInvitedByToJSON } from './ListWorldCollaborationsItemInvitedBy.ts';
export interface ListWorldExperienceActivityItem {
	id: string;
	placeId?: string | null;
	actor?: ListWorldCollaborationsItemInvitedBy | null;
	via: ListWorldExperienceActivityItemViaEnum;
	action: string;
	summary: string;
	targets: Array<string>;
	seqFrom?: number | null;
	seqTo?: number | null;
	revertible: boolean;
	revertedAt?: string | null;
	revertedBy?: string | null;
	createdAt: string;
}
export enum ListWorldExperienceActivityItemViaEnum {
	Api = 'api',
	System = 'system',
	Package = 'package',
	Mcp = 'mcp',
	Studio = 'studio',
	Assistant = 'assistant',
	Cli = 'cli'
}
export function ListWorldExperienceActivityItemFromJSON(json: any): ListWorldExperienceActivityItem {
	return ListWorldExperienceActivityItemFromJSONTyped(json, false);
}
export function ListWorldExperienceActivityItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperienceActivityItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'placeId': json['placeId'] ?? undefined,
		'actor': !exists(json, 'actor') ? undefined : ListWorldCollaborationsItemInvitedByFromJSON(json['actor']),
		'via': json['via'],
		'action': json['action'],
		'summary': json['summary'],
		'targets': json['targets'],
		'seqFrom': json['seqFrom'] ?? undefined,
		'seqTo': json['seqTo'] ?? undefined,
		'revertible': json['revertible'],
		'revertedAt': json['revertedAt'] ?? undefined,
		'revertedBy': json['revertedBy'] ?? undefined,
		'createdAt': json['createdAt'],
	};
}
export function ListWorldExperienceActivityItemToJSON(value?: ListWorldExperienceActivityItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'placeId': value.placeId,
		'actor': ListWorldCollaborationsItemInvitedByToJSON(value.actor),
		'via': value.via,
		'action': value.action,
		'summary': value.summary,
		'targets': value.targets,
		'seqFrom': value.seqFrom,
		'seqTo': value.seqTo,
		'revertible': value.revertible,
		'revertedAt': value.revertedAt,
		'revertedBy': value.revertedBy,
		'createdAt': value.createdAt,
	};
}
