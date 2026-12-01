import { exists } from '../../runtime.ts';
export interface CreateVideoRequestAnswerResponseData {
	id: string;
	platformListingId: string;
	buyerUserId: string;
	sellerUserId: string;
	note?: string | null;
	/** open | answered | declined */
	status: string;
	videoUrl?: string | null;
	sellerNote?: string | null;
	answeredAt?: Date | null;
	createdAt: Date;
}
export function CreateVideoRequestAnswerResponseDataFromJSON(json: any): CreateVideoRequestAnswerResponseData {
	return CreateVideoRequestAnswerResponseDataFromJSONTyped(json, false);
}
export function CreateVideoRequestAnswerResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVideoRequestAnswerResponseData {
	if (json == null) return json;
	return {
		'id': json['id'],
		'platformListingId': json['platformListingId'],
		'buyerUserId': json['buyerUserId'],
		'sellerUserId': json['sellerUserId'],
		'note': json['note'] ?? undefined,
		'status': json['status'],
		'videoUrl': json['videoUrl'] ?? undefined,
		'sellerNote': json['sellerNote'] ?? undefined,
		'answeredAt': !exists(json, 'answeredAt') ? undefined : (json['answeredAt'] === null ? null : new Date(json['answeredAt'])),
		'createdAt': (new Date(json['createdAt'])),
	};
}
export function CreateVideoRequestAnswerResponseDataToJSON(value?: CreateVideoRequestAnswerResponseData | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'platformListingId': value.platformListingId,
		'buyerUserId': value.buyerUserId,
		'sellerUserId': value.sellerUserId,
		'note': value.note,
		'status': value.status,
		'videoUrl': value.videoUrl,
		'sellerNote': value.sellerNote,
		'answeredAt': value.answeredAt === undefined ? undefined : (value.answeredAt === null ? null : value.answeredAt.toISOString()),
		'createdAt': (value.createdAt.toISOString()),
	};
}
