CREATE TABLE `persons` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`name` text NOT NULL,
	`age` integer NOT NULL
);
--> statement-breakpoint
DROP TABLE `articles`;--> statement-breakpoint
DROP TABLE `users`;