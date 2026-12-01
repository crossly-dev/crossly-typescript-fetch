import { exists } from '../../runtime.ts';
export interface GetStorefrontOnboardingResponseStorefront {
	id: string;
	name: string;
	createdAt: Date;
	updatedAt: Date;
	status: GetStorefrontOnboardingResponseStorefrontStatusEnum;
	isDefault: boolean;
	ownerUserId: string;
	slug: string;
	nameAuto: boolean;
	onboardedAt?: Date | null;
	currency?: string | null;
}
export enum GetStorefrontOnboardingResponseStorefrontStatusEnum {
	Draft = 'draft',
	Live = 'live',
	Paused = 'paused',
	Archived = 'archived'
}
export function GetStorefrontOnboardingResponseStorefrontFromJSON(json: any): GetStorefrontOnboardingResponseStorefront {
	return GetStorefrontOnboardingResponseStorefrontFromJSONTyped(json, false);
}
export function GetStorefrontOnboardingResponseStorefrontFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontOnboardingResponseStorefront {
	if (json == null) return json;
	return {
		'id': json['id'],
		'name': json['name'],
		'createdAt': (new Date(json['createdAt'])),
		'updatedAt': (new Date(json['updatedAt'])),
		'status': json['status'],
		'isDefault': json['isDefault'],
		'ownerUserId': json['ownerUserId'],
		'slug': json['slug'],
		'nameAuto': json['nameAuto'],
		'onboardedAt': !exists(json, 'onboardedAt') ? undefined : (json['onboardedAt'] === null ? null : new Date(json['onboardedAt'])),
		'currency': json['currency'] ?? undefined,
	};
}
export function GetStorefrontOnboardingResponseStorefrontToJSON(value?: GetStorefrontOnboardingResponseStorefront | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'name': value.name,
		'createdAt': (value.createdAt.toISOString()),
		'updatedAt': (value.updatedAt.toISOString()),
		'status': value.status,
		'isDefault': value.isDefault,
		'ownerUserId': value.ownerUserId,
		'slug': value.slug,
		'nameAuto': value.nameAuto,
		'onboardedAt': value.onboardedAt === undefined ? undefined : (value.onboardedAt === null ? null : value.onboardedAt.toISOString()),
		'currency': value.currency,
	};
}
