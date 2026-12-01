import { exists } from '../../runtime.ts';
import { CreateListingLinkRequestSnapshot, CreateListingLinkRequestSnapshotFromJSON, CreateListingLinkRequestSnapshotToJSON } from './CreateListingLinkRequestSnapshot.ts';
export interface CreateListingLinkRequest {
	platform: string;
	externalId: string;
	crosslyListingId?: string;
	snapshot?: CreateListingLinkRequestSnapshot;
	sequence?: number;
}
export function CreateListingLinkRequestFromJSON(json: any): CreateListingLinkRequest {
	return CreateListingLinkRequestFromJSONTyped(json, false);
}
export function CreateListingLinkRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingLinkRequest {
	if (json == null) return json;
	return {
		'platform': json['platform'],
		'externalId': json['externalId'],
		'crosslyListingId': json['crosslyListingId'] ?? undefined,
		'snapshot': !exists(json, 'snapshot') ? undefined : CreateListingLinkRequestSnapshotFromJSON(json['snapshot']),
		'sequence': json['sequence'] ?? undefined,
	};
}
export function CreateListingLinkRequestToJSON(value?: CreateListingLinkRequest | null): any {
	if (value == null) return value;
	return {
		'platform': value.platform,
		'externalId': value.externalId,
		'crosslyListingId': value.crosslyListingId,
		'snapshot': CreateListingLinkRequestSnapshotToJSON(value.snapshot),
		'sequence': value.sequence,
	};
}
