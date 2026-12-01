export interface ListLiveStreamsItem {
	id: string;
	title: string;
	description?: string | null;
	coverImageUrl?: string | null;
	category?: string | null;
	status: string;
	scheduledAt: string;
	startedAt?: string | null;
	endedAt?: string | null;
	replayUrl?: string | null;
	pinnedPlatformListingId?: string | null;
	connectionMethod?: string | null;
	peakViewers: number;
}
export function ListLiveStreamsItemFromJSON(json: any): ListLiveStreamsItem {
	return ListLiveStreamsItemFromJSONTyped(json, false);
}
export function ListLiveStreamsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListLiveStreamsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'title': json['title'],
		'description': json['description'] ?? undefined,
		'coverImageUrl': json['coverImageUrl'] ?? undefined,
		'category': json['category'] ?? undefined,
		'status': json['status'],
		'scheduledAt': json['scheduledAt'],
		'startedAt': json['startedAt'] ?? undefined,
		'endedAt': json['endedAt'] ?? undefined,
		'replayUrl': json['replayUrl'] ?? undefined,
		'pinnedPlatformListingId': json['pinnedPlatformListingId'] ?? undefined,
		'connectionMethod': json['connectionMethod'] ?? undefined,
		'peakViewers': json['peakViewers'],
	};
}
export function ListLiveStreamsItemToJSON(value?: ListLiveStreamsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'title': value.title,
		'description': value.description,
		'coverImageUrl': value.coverImageUrl,
		'category': value.category,
		'status': value.status,
		'scheduledAt': value.scheduledAt,
		'startedAt': value.startedAt,
		'endedAt': value.endedAt,
		'replayUrl': value.replayUrl,
		'pinnedPlatformListingId': value.pinnedPlatformListingId,
		'connectionMethod': value.connectionMethod,
		'peakViewers': value.peakViewers,
	};
}
