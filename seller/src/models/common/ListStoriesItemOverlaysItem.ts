export interface ListStoriesItemOverlaysItem {
	id: string;
	kind: string;
	text?: string;
	font?: ListStoriesItemOverlaysItemFontEnum;
	color?: string;
	background?: ListStoriesItemOverlaysItemBackgroundEnum;
	align?: ListStoriesItemOverlaysItemAlignEnum;
	x?: number;
	y?: number;
	scale?: number;
	rotation?: number;
	platformListingId?: string;
	variant?: ListStoriesItemOverlaysItemVariantEnum;
	username?: string;
	url?: string;
	label?: string;
	emoji?: string;
	strokes?: Array<{ [key: string]: any; }>;
}
export enum ListStoriesItemOverlaysItemFontEnum {
	Strong = 'strong',
	Classic = 'classic',
	Modern = 'modern',
	Neon = 'neon',
	Typewriter = 'typewriter'
}/**
*/
export enum ListStoriesItemOverlaysItemBackgroundEnum {
	None = 'none',
	Solid = 'solid',
	Translucent = 'translucent'
}/**
*/
export enum ListStoriesItemOverlaysItemAlignEnum {
	Left = 'left',
	Right = 'right',
	Center = 'center'
}/**
*/
export enum ListStoriesItemOverlaysItemVariantEnum {
	Light = 'light',
	Dark = 'dark'
}
export function ListStoriesItemOverlaysItemFromJSON(json: any): ListStoriesItemOverlaysItem {
	return ListStoriesItemOverlaysItemFromJSONTyped(json, false);
}
export function ListStoriesItemOverlaysItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListStoriesItemOverlaysItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'kind': json['kind'],
		'text': json['text'] ?? undefined,
		'font': json['font'] ?? undefined,
		'color': json['color'] ?? undefined,
		'background': json['background'] ?? undefined,
		'align': json['align'] ?? undefined,
		'x': json['x'] ?? undefined,
		'y': json['y'] ?? undefined,
		'scale': json['scale'] ?? undefined,
		'rotation': json['rotation'] ?? undefined,
		'platformListingId': json['platformListingId'] ?? undefined,
		'variant': json['variant'] ?? undefined,
		'username': json['username'] ?? undefined,
		'url': json['url'] ?? undefined,
		'label': json['label'] ?? undefined,
		'emoji': json['emoji'] ?? undefined,
		'strokes': json['strokes'] ?? undefined,
	};
}
export function ListStoriesItemOverlaysItemToJSON(value?: ListStoriesItemOverlaysItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'kind': value.kind,
		'text': value.text,
		'font': value.font,
		'color': value.color,
		'background': value.background,
		'align': value.align,
		'x': value.x,
		'y': value.y,
		'scale': value.scale,
		'rotation': value.rotation,
		'platformListingId': value.platformListingId,
		'variant': value.variant,
		'username': value.username,
		'url': value.url,
		'label': value.label,
		'emoji': value.emoji,
		'strokes': value.strokes,
	};
}
