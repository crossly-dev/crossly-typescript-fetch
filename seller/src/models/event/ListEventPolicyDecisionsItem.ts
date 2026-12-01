export interface ListEventPolicyDecisionsItem {
	id: string;
	source: ListEventPolicyDecisionsItemSourceEnum;
	sourceRef?: string | null;
	platform: string;
	externalId?: string | null;
	platformListingId?: string | null;
	listingId?: string | null;
	event: ListEventPolicyDecisionsItemEventEnum;
	ownership: ListEventPolicyDecisionsItemOwnershipEnum;
	action: ListEventPolicyDecisionsItemActionEnum;
	requestedAction: ListEventPolicyDecisionsItemRequestedActionEnum;
	scope: ListEventPolicyDecisionsItemScopeEnum;
	ruleId?: string | null;
	outcome: ListEventPolicyDecisionsItemOutcomeEnum;
	detail: { [key: string]: any; };
	/** The item's name for the feed: its listing's title, else the title the event carried (detail.title), else null. */
	title?: string | null;
	/** A non-email 'review' decision the seller can still confirm (POST /api/event-policies/decisions/:id/confirm). */
	canConfirm: boolean;
	createdAt: string;
}
export enum ListEventPolicyDecisionsItemSourceEnum {
	Email = 'email',
	Manual = 'manual',
	Webhook = 'webhook',
	Poller = 'poller',
	AppRelay = 'app_relay'
}/**
*/
export enum ListEventPolicyDecisionsItemEventEnum {
	Sale = 'sale',
	Message = 'message',
	Refunded = 'refunded',
	Offer = 'offer',
	OrderCancelled = 'order_cancelled',
	ReturnOpened = 'return_opened',
	LabelReady = 'label_ready',
	Shipped = 'shipped',
	Delivered = 'delivered',
	PayoutSent = 'payout_sent',
	ListingEnded = 'listing_ended'
}/**
*/
export enum ListEventPolicyDecisionsItemOwnershipEnum {
	Crossly = 'crossly',
	Imported = 'imported',
	OtherTool = 'other_tool',
	AppManaged = 'app_managed',
	Untracked = 'untracked'
}/**
*/
export enum ListEventPolicyDecisionsItemActionEnum {
	Record = 'record',
	Ignore = 'ignore',
	Notify = 'notify',
	Review = 'review',
	MarkEnded = 'mark_ended',
	Import = 'import',
	RecordAndDelist = 'record_and_delist',
	ImportAndRecord = 'import_and_record',
	MarkEndedAndDelist = 'mark_ended_and_delist',
	Apply = 'apply',
	ApplyAndRestock = 'apply_and_restock'
}/**
*/
export enum ListEventPolicyDecisionsItemRequestedActionEnum {
	Record = 'record',
	Ignore = 'ignore',
	Notify = 'notify',
	Review = 'review',
	MarkEnded = 'mark_ended',
	Import = 'import',
	RecordAndDelist = 'record_and_delist',
	ImportAndRecord = 'import_and_record',
	MarkEndedAndDelist = 'mark_ended_and_delist',
	Apply = 'apply',
	ApplyAndRestock = 'apply_and_restock'
}/**
*/
export enum ListEventPolicyDecisionsItemScopeEnum {
	Default = 'default',
	App = 'app',
	Platform = 'platform',
	Global = 'global'
}/**
*/
export enum ListEventPolicyDecisionsItemOutcomeEnum {
	Skipped = 'skipped',
	Failed = 'failed',
	Done = 'done',
	Review = 'review'
}
export function ListEventPolicyDecisionsItemFromJSON(json: any): ListEventPolicyDecisionsItem {
	return ListEventPolicyDecisionsItemFromJSONTyped(json, false);
}
export function ListEventPolicyDecisionsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListEventPolicyDecisionsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'source': json['source'],
		'sourceRef': json['sourceRef'] ?? undefined,
		'platform': json['platform'],
		'externalId': json['externalId'] ?? undefined,
		'platformListingId': json['platformListingId'] ?? undefined,
		'listingId': json['listingId'] ?? undefined,
		'event': json['event'],
		'ownership': json['ownership'],
		'action': json['action'],
		'requestedAction': json['requestedAction'],
		'scope': json['scope'],
		'ruleId': json['ruleId'] ?? undefined,
		'outcome': json['outcome'],
		'detail': json['detail'],
		'title': json['title'] ?? undefined,
		'canConfirm': json['canConfirm'],
		'createdAt': json['createdAt'],
	};
}
export function ListEventPolicyDecisionsItemToJSON(value?: ListEventPolicyDecisionsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'source': value.source,
		'sourceRef': value.sourceRef,
		'platform': value.platform,
		'externalId': value.externalId,
		'platformListingId': value.platformListingId,
		'listingId': value.listingId,
		'event': value.event,
		'ownership': value.ownership,
		'action': value.action,
		'requestedAction': value.requestedAction,
		'scope': value.scope,
		'ruleId': value.ruleId,
		'outcome': value.outcome,
		'detail': value.detail,
		'title': value.title,
		'canConfirm': value.canConfirm,
		'createdAt': value.createdAt,
	};
}
