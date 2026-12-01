import { exists } from '../../runtime.ts';
import { ListWorldExperiencePlacePublishesItemChecks, ListWorldExperiencePlacePublishesItemChecksFromJSON, ListWorldExperiencePlacePublishesItemChecksToJSON } from './ListWorldExperiencePlacePublishesItemChecks.ts';
import { ListWorldExperiencePlacePublishesItemDetails, ListWorldExperiencePlacePublishesItemDetailsFromJSON, ListWorldExperiencePlacePublishesItemDetailsToJSON } from './ListWorldExperiencePlacePublishesItemDetails.ts';
import { ListWorldExperiencePlacePublishesItemRatingAnswers, ListWorldExperiencePlacePublishesItemRatingAnswersFromJSON, ListWorldExperiencePlacePublishesItemRatingAnswersToJSON } from './ListWorldExperiencePlacePublishesItemRatingAnswers.ts';
export interface ListWorldExperiencePlacePublishesItem {
	id: string;
	experienceId: string;
	placeId: string;
	versionId: string;
	versionNumber?: number | null;
	state: ListWorldExperiencePlacePublishesItemStateEnum;
	details: ListWorldExperiencePlacePublishesItemDetails;
	ratingAnswers?: ListWorldExperiencePlacePublishesItemRatingAnswers | null;
	rating?: string | null;
	ratingReasons: Array<string>;
	/** Content descriptors (IARC style) the rating shows with on every surface. */
	ratingDescriptors: Array<string>;
	/** Interactive elements (users interact, purchases, random items). */
	ratingNotices: Array<string>;
	/** Answers that can never be published (sexual content, nudity, gore, real-money gambling). */
	ratingRefused: Array<string>;
	access?: ListWorldExperiencePlacePublishesItemAccessEnum;
	moneyAcknowledged: boolean;
	sells: boolean;
	checks: ListWorldExperiencePlacePublishesItemChecks;
	lane?: ListWorldExperiencePlacePublishesItemLaneEnum;
	slaHours?: number | null;
	dueAt?: string | null;
	reviewNote?: string | null;
	submittedAt?: string | null;
	decidedAt?: string | null;
	rolloutPercent: number;
	rolloutStartedAt?: string | null;
	haltedReason?: string | null;
	liveAt?: string | null;
	createdAt: string;
	updatedAt: string;
}
export enum ListWorldExperiencePlacePublishesItemStateEnum {
	Draft = 'draft',
	Live = 'live',
	Cancelled = 'cancelled',
	Superseded = 'superseded',
	InReview = 'in_review',
	Rejected = 'rejected',
	Approved = 'approved',
	Halted = 'halted',
	RollingOut = 'rolling_out'
}/**
*/
export enum ListWorldExperiencePlacePublishesItemAccessEnum {
	Private = 'private',
	Unlisted = 'unlisted',
	Public = 'public',
	Friends = 'friends'
}/**
*/
export enum ListWorldExperiencePlacePublishesItemLaneEnum {
	Auto = 'auto',
	Human = 'human'
}
export function ListWorldExperiencePlacePublishesItemFromJSON(json: any): ListWorldExperiencePlacePublishesItem {
	return ListWorldExperiencePlacePublishesItemFromJSONTyped(json, false);
}
export function ListWorldExperiencePlacePublishesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperiencePlacePublishesItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'experienceId': json['experienceId'],
		'placeId': json['placeId'],
		'versionId': json['versionId'],
		'versionNumber': json['versionNumber'] ?? undefined,
		'state': json['state'],
		'details': ListWorldExperiencePlacePublishesItemDetailsFromJSON(json['details']),
		'ratingAnswers': !exists(json, 'ratingAnswers') ? undefined : ListWorldExperiencePlacePublishesItemRatingAnswersFromJSON(json['ratingAnswers']),
		'rating': json['rating'] ?? undefined,
		'ratingReasons': json['ratingReasons'],
		'ratingDescriptors': json['ratingDescriptors'],
		'ratingNotices': json['ratingNotices'],
		'ratingRefused': json['ratingRefused'],
		'access': json['access'] ?? undefined,
		'moneyAcknowledged': json['moneyAcknowledged'],
		'sells': json['sells'],
		'checks': ListWorldExperiencePlacePublishesItemChecksFromJSON(json['checks']),
		'lane': json['lane'] ?? undefined,
		'slaHours': json['slaHours'] ?? undefined,
		'dueAt': json['dueAt'] ?? undefined,
		'reviewNote': json['reviewNote'] ?? undefined,
		'submittedAt': json['submittedAt'] ?? undefined,
		'decidedAt': json['decidedAt'] ?? undefined,
		'rolloutPercent': json['rolloutPercent'],
		'rolloutStartedAt': json['rolloutStartedAt'] ?? undefined,
		'haltedReason': json['haltedReason'] ?? undefined,
		'liveAt': json['liveAt'] ?? undefined,
		'createdAt': json['createdAt'],
		'updatedAt': json['updatedAt'],
	};
}
export function ListWorldExperiencePlacePublishesItemToJSON(value?: ListWorldExperiencePlacePublishesItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'experienceId': value.experienceId,
		'placeId': value.placeId,
		'versionId': value.versionId,
		'versionNumber': value.versionNumber,
		'state': value.state,
		'details': ListWorldExperiencePlacePublishesItemDetailsToJSON(value.details),
		'ratingAnswers': ListWorldExperiencePlacePublishesItemRatingAnswersToJSON(value.ratingAnswers),
		'rating': value.rating,
		'ratingReasons': value.ratingReasons,
		'ratingDescriptors': value.ratingDescriptors,
		'ratingNotices': value.ratingNotices,
		'ratingRefused': value.ratingRefused,
		'access': value.access,
		'moneyAcknowledged': value.moneyAcknowledged,
		'sells': value.sells,
		'checks': ListWorldExperiencePlacePublishesItemChecksToJSON(value.checks),
		'lane': value.lane,
		'slaHours': value.slaHours,
		'dueAt': value.dueAt,
		'reviewNote': value.reviewNote,
		'submittedAt': value.submittedAt,
		'decidedAt': value.decidedAt,
		'rolloutPercent': value.rolloutPercent,
		'rolloutStartedAt': value.rolloutStartedAt,
		'haltedReason': value.haltedReason,
		'liveAt': value.liveAt,
		'createdAt': value.createdAt,
		'updatedAt': value.updatedAt,
	};
}
