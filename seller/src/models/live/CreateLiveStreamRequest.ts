import { exists } from '../../runtime.ts';
import { CreateLiveStreamRequestFromVault, CreateLiveStreamRequestFromVaultFromJSON, CreateLiveStreamRequestFromVaultToJSON } from './CreateLiveStreamRequestFromVault.ts';
import { UpdateLiveStreamPromoteRequest, UpdateLiveStreamPromoteRequestFromJSON, UpdateLiveStreamPromoteRequestToJSON } from './UpdateLiveStreamPromoteRequest.ts';
export interface CreateLiveStreamRequest {
	title: string;
	scheduledAt: string;
	description?: string;
	coverImageUrl?: string;
	category?: string;
	platformListingIds?: Array<string>;
	/** Which of those ship from your Crossly vault (each listing's item needs a unit you sent in). */
	fromVault?: Array<CreateLiveStreamRequestFromVault>;
	promote?: UpdateLiveStreamPromoteRequest;
}
export function CreateLiveStreamRequestFromJSON(json: any): CreateLiveStreamRequest {
	return CreateLiveStreamRequestFromJSONTyped(json, false);
}
export function CreateLiveStreamRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateLiveStreamRequest {
	if (json == null) return json;
	return {
		'title': json['title'],
		'scheduledAt': json['scheduledAt'],
		'description': json['description'] ?? undefined,
		'coverImageUrl': json['coverImageUrl'] ?? undefined,
		'category': json['category'] ?? undefined,
		'platformListingIds': json['platformListingIds'] ?? undefined,
		'fromVault': !exists(json, 'fromVault') ? undefined : ((json['fromVault'] as Array<any>).map(CreateLiveStreamRequestFromVaultFromJSON)),
		'promote': !exists(json, 'promote') ? undefined : UpdateLiveStreamPromoteRequestFromJSON(json['promote']),
	};
}
export function CreateLiveStreamRequestToJSON(value?: CreateLiveStreamRequest | null): any {
	if (value == null) return value;
	return {
		'title': value.title,
		'scheduledAt': value.scheduledAt,
		'description': value.description,
		'coverImageUrl': value.coverImageUrl,
		'category': value.category,
		'platformListingIds': value.platformListingIds,
		'fromVault': value.fromVault === undefined ? undefined : ((value.fromVault as Array<any>).map(CreateLiveStreamRequestFromVaultToJSON)),
		'promote': UpdateLiveStreamPromoteRequestToJSON(value.promote),
	};
}
