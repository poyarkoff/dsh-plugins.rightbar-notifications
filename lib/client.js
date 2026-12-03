window.__ModuleLoader__.load({
	id: "dsh-plugin-rightbar-notifications",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		const react = require("react");

		/** Right-Sidebar page type this plugin contributes. */
		const TAB_KIND = "rightbar-notifications";
		const TAB_ID = "dsh-plugin-rightbar-notifications";
		/** Host row id; its volatile config drives the panel. */
		const ENTRY_ID = "rightbar-notifications";
		const LOCALE_NS = "rightbarNotifications";

		const LOCALE_DICTIONARY = {
			en: {
				title: "Notifications",
				description: "Pending approvals and questions, plus finished sessions",
				pendingHeading: "Waiting for you",
				completedHeading: "Finished",
				approval: "Approval",
				question: "Question",
				planReview: "Plan review",
				action: "Action",
				completed: "Finished",
				empty: "Nothing needs you right now",
				subagent: "Subagent",
				allowOnce: "Allow once",
				reject: "Reject",
				answered: "Answered",
				answerFailed: "Could not answer — open the session",
				textSize: "Text",
				small: "S",
				medium: "M",
				large: "L",
				pin: "Pin",
				unpin: "Unpin",
				pinTitle: "Keep the panel open"
			},
			ru: {
				title: "Уведомления",
				description: "Ожидающие подтверждения и вопросы, а также завершённые сессии",
				pendingHeading: "Ждут вас",
				completedHeading: "Завершены",
				approval: "Подтверждение",
				question: "Вопрос",
				planReview: "Проверка плана",
				action: "Действие",
				completed: "Завершено",
				empty: "Сейчас ничего не ждёт вас",
				subagent: "Суб агент",
				allowOnce: "Разрешить",
				reject: "Отклонить",
				answered: "Отвечено",
				answerFailed: "Не удалось ответить — откройте сессию",
				textSize: "Текст",
				small: "S",
				medium: "M",
				large: "L",
				pin: "Закрепить",
				unpin: "Открепить",
				pinTitle: "Держать панель открытой"
			},
			zh: {
				title: "通知",
				description: "等待您的确认与提问，以及已完成的会话",
				pendingHeading: "等待您",
				completedHeading: "已完成",
				approval: "审批",
				question: "提问",
				planReview: "计划审核",
				action: "操作",
				completed: "已完成",
				empty: "当前没有需要您处理的事项",
				subagent: "子代理",
				allowOnce: "允许一次",
				reject: "拒绝",
				answered: "已答复",
				answerFailed: "无法答复，请打开会话",
				textSize: "文字",
				small: "S",
				medium: "M",
				large: "L",
				pin: "固定",
				unpin: "取消固定",
				pinTitle: "保持面板打开"
			}
		};

		const DEFAULT_SETTINGS = {
			autoOpen: true,
			showCompleted: true,
			pinOpen: false,
			fontSize: 14,
			rowPadding: 10
		};
		const FONT_MIN = 10;
		const FONT_MAX = 20;
		const PADDING_MIN = 4;
		const PADDING_MAX = 16;

		// ---- state -----------------------------------------------------------
		let root = null;
		let configForm = null;
		let settings = {
			...DEFAULT_SETTINGS
		};
		let snapshot = {
			status: new Map(),
			list: {
				ids: [],
				byId: {}
			},
			settings
		};
		const listeners = /* @__PURE__ */ new Set();

		function publish(next) {
			snapshot = next;
			for (const listener of [...listeners]) {
				try {
					listener();
				} catch {}
			}
		}

		function subscribe(listener) {
			listeners.add(listener);
			return () => {
				listeners.delete(listener);
			};
		}

		function getSnapshot() {
			return snapshot;
		}

		function readState() {
			if (root === null) return;
			let status;
			let list;
			try {
				status = root.uiSession.sessionStatus.getSnapshot();
			} catch {
				status = new Map();
			}
			try {
				list = root.sessions.list.getSnapshot();
			} catch {
				list = {
					ids: [],
					byId: {}
				};
			}
			publish({
				status,
				list,
				settings
			});
		}

		function clampNumber(value, fallback, min, max) {
			return typeof value === "number" && Number.isFinite(value) ? Math.min(max, Math.max(min, Math.round(value))) : fallback;
		}

		function readSettings(form) {
			let value;
			try {
				value = form.getSnapshot().value;
			} catch {
				value = void 0;
			}
			const fields = value !== null && typeof value === "object" ? value : {};
			const next = {
				autoOpen: fields.autoOpen !== false,
				showCompleted: fields.showCompleted !== false,
				pinOpen: fields.pinOpen === true,
				fontSize: clampNumber(fields.fontSize, DEFAULT_SETTINGS.fontSize, FONT_MIN, FONT_MAX),
				rowPadding: clampNumber(fields.rowPadding, DEFAULT_SETTINGS.rowPadding, PADDING_MIN, PADDING_MAX)
			};
			const changed = Object.keys(next).some((key) => next[key] !== settings[key]);
			settings = next;
			if (changed) publish({
				...snapshot,
				settings
			});
		}

		/** Persist one setting through the plugin's own form, with an immediate local value. */
		function writeSetting(field, value) {
			settings = {
				...settings,
				[field]: value
			};
			publish({
				...snapshot,
				settings
			});
			if (configForm === null) return;
			try {
				const state = configForm.getSnapshot();
				void configForm.mutate([{
					op: "set",
					path: [field],
					value
				}], state.revision);
			} catch {}
		}

		function openTab() {
			try {
				root.sidebarRight.openTab(TAB_KIND);
			} catch {}
		}

		// ---- presentation ----------------------------------------------------
		function sectionStyle(size) {
			return {
				margin: "10px 0 0",
				padding: "0 2px",
				fontSize: `${Math.max(10, size - 2)}px`,
				lineHeight: "16px",
				fontWeight: 600,
				letterSpacing: "0.02em",
				textTransform: "uppercase",
				color: "var(--dsw-alias-label-tertiary, #8a8f98)"
			};
		}

		function rowStyle(size, padding, pending) {
			return {
				display: "flex",
				flexDirection: "column",
				gap: "3px",
				width: "100%",
				boxSizing: "border-box",
				padding: `${padding}px ${Math.min(20, padding + 2)}px`,
				border: "1px solid var(--dsw-alias-border-l1, rgba(127, 127, 127, 0.22))",
				borderLeftWidth: "3px",
				borderLeftStyle: "solid",
				borderLeftColor: pending ? "var(--dsw-alias-state-business-primary, #4d6bfe)" : "var(--dsw-alias-label-tertiary, #8a8f98)",
				borderRadius: "var(--dsw-radius-md, 8px)",
				background: "var(--dsw-alias-bg-l1, rgba(127, 127, 127, 0.04))",
				color: "inherit",
				font: "inherit",
				textAlign: "left",
				cursor: "pointer",
				outline: "none"
			};
		}

		function headStyle() {
			return {
				display: "flex",
				alignItems: "center",
				gap: "8px",
				minWidth: "0"
			};
		}

		function titleStyle(size) {
			return {
				flex: "1 1 auto",
				minWidth: "0",
				overflow: "hidden",
				textOverflow: "ellipsis",
				whiteSpace: "nowrap",
				fontSize: `${size}px`,
				lineHeight: `${Math.round(size * 1.38)}px`,
				color: "var(--dsw-alias-label-primary, inherit)"
			};
		}

		function badgeStyle(size) {
			return {
				flex: "0 0 auto",
				padding: "0 6px",
				borderRadius: "999px",
				fontSize: `${Math.max(9, size - 3)}px`,
				lineHeight: "16px",
				fontWeight: 600,
				letterSpacing: "0.015em",
				color: "var(--dsw-alias-label-secondary, inherit)",
				background: "var(--dsw-alias-bg-module-platform, rgba(127, 127, 127, 0.12))"
			};
		}

		function detailStyle(size) {
			return {
				overflow: "hidden",
				textOverflow: "ellipsis",
				whiteSpace: "nowrap",
				fontSize: `${Math.max(10, size - 2)}px`,
				lineHeight: `${Math.round(size * 1.23)}px`,
				color: "var(--dsw-alias-label-tertiary, inherit)"
			};
		}

		function actionsStyle() {
			return {
				display: "flex",
				alignItems: "center",
				gap: "6px",
				marginTop: "4px",
				flexWrap: "wrap"
			};
		}

		function actionButtonStyle(primary) {
			return {
				font: "inherit",
				fontSize: "11px",
				lineHeight: "18px",
				padding: "2px 10px",
				borderRadius: "999px",
				border: "1px solid var(--dsw-alias-border-l1, rgba(127, 127, 127, 0.28))",
				background: primary ? "var(--dsw-alias-state-business-primary, #4d6bfe)" : "transparent",
				color: primary ? "var(--dsw-alias-label-on-business, #fff)" : "var(--dsw-alias-label-secondary, inherit)",
				cursor: "pointer"
			};
		}

		function toolbarStyle() {
			return {
				display: "flex",
				alignItems: "center",
				gap: "4px",
				flexWrap: "wrap",
				padding: "0 2px 8px",
				borderBottom: "1px solid var(--dsw-alias-border-l1, rgba(127, 127, 127, 0.18))"
			};
		}

		function toolbarButtonStyle(active) {
			return {
				font: "inherit",
				fontSize: "11px",
				lineHeight: "18px",
				minWidth: "22px",
				padding: "1px 6px",
				borderRadius: "5px",
				border: active ? "1px solid var(--dsw-alias-state-business-primary, #4d6bfe)" : "1px solid transparent",
				background: active ? "var(--dsw-alias-bg-module-platform, rgba(77, 107, 254, 0.18))" : "transparent",
				color: "var(--dsw-alias-label-secondary, inherit)",
				cursor: "pointer"
			};
		}

		function emptyStyle() {
			return {
				display: "flex",
				flexDirection: "column",
				alignItems: "center",
				justifyContent: "center",
				gap: "6px",
				padding: "24px 12px",
				textAlign: "center",
				fontSize: "12px",
				lineHeight: "18px",
				color: "var(--dsw-alias-label-tertiary, inherit)"
			};
		}

		function resolveDisplayText(value) {
			if (typeof value === "string") return value;
			if (value === null || value === void 0) return "";
			try {
				const resolved = root === null ? void 0 : root.locale.resolveText(value);
				return typeof resolved === "string" ? resolved : "";
			} catch {
				return "";
			}
		}

		function kindLabel(interaction, t) {
			const kind = interaction !== null && typeof interaction === "object" && typeof interaction.kind === "string" ? interaction.kind : "";
			if (kind === "approval") return t("approval");
			if (kind === "question") return t("question");
			if (kind === "plan-review") return t("planReview");
			return t("action");
		}

		function detailOf(interaction) {
			if (interaction === null || typeof interaction !== "object") return "";
			const parts = [];
			if (typeof interaction.toolName === "string" && interaction.toolName !== "") parts.push(interaction.toolName);
			const reason = resolveDisplayText(interaction.displayReason)
				|| resolveDisplayText(interaction.reason)
				|| resolveDisplayText(interaction.question)
				|| resolveDisplayText(interaction.title);
			if (reason !== "") parts.push(reason);
			return parts.join(" · ");
		}

		function openSession(sessionId) {
			try {
				root.uiWorkspace.openSession(sessionId);
			} catch {}
		}

		/** Rows derived from the Session status snapshot, pending first. */
		function rowsOf(state) {
			const status = state.status !== null && typeof state.status === "object" && typeof state.status.forEach === "function" ? state.status : new Map();
			const byId = state.list !== null && typeof state.list === "object" && state.list.byId !== null ? state.list.byId : {};
			const ids = state.list !== null && typeof state.list === "object" && Array.isArray(state.list.ids) ? state.list.ids : [];
			const order = new Map(ids.map((id, index) => [id, index]));
			const showCompleted = state.settings === void 0 || state.settings.showCompleted !== false;
			const rows = [];
			for (const [sessionId, value] of status) {
				if (value === null || typeof value !== "object") continue;
				const summary = byId[sessionId];
				const row = {
					sessionId,
					title: summary !== null && typeof summary === "object" && typeof summary.displayTitle === "string" ? summary.displayTitle : String(sessionId),
					subagent: summary !== null && typeof summary === "object" && (summary.origin === "subagent" || summary.parentId !== void 0)
				};
				if (value.pendingInteraction !== void 0 && value.pendingInteraction !== null) rows.push({
					...row,
					kind: "pending",
					interaction: value.pendingInteraction
				});
				else if (value.completionUnread === true && showCompleted) rows.push({
					...row,
					kind: "completed"
				});
			}
			rows.sort((left, right) => {
				if (left.kind !== right.kind) return left.kind === "pending" ? -1 : 1;
				return (order.get(left.sessionId) ?? Number.MAX_SAFE_INTEGER) - (order.get(right.sessionId) ?? Number.MAX_SAFE_INTEGER);
			});
			return rows;
		}

		function pendingCountOf(state) {
			let count = 0;
			for (const row of rowsOf(state)) if (row.kind === "pending") count += 1;
			return count;
		}

		function NotificationsTitle({ t }) {
			const state = react.useSyncExternalStore(subscribe, getSnapshot);
			const count = pendingCountOf(state);
			return react.createElement("span", {
				style: {
					overflow: "hidden",
					textOverflow: "ellipsis",
					whiteSpace: "nowrap"
				}
			}, count > 0 ? `${t("title")} (${count})` : t("title"));
		}

		function Toolbar({ t, settings: view }) {
			const fontStep = (delta) => writeSetting("fontSize", clampNumber(view.fontSize + delta, DEFAULT_SETTINGS.fontSize, FONT_MIN, FONT_MAX));
			const paddingStep = (value) => writeSetting("rowPadding", value);
			const togglePin = () => {
				const next = !view.pinOpen;
				writeSetting("pinOpen", next);
				if (next) openTab();
			};
			const sizes = [{
				value: 6,
				label: t("small")
			}, {
				value: 8,
				label: t("medium")
			}, {
				value: 12,
				label: t("large")
			}];
			const buttons = [
				react.createElement("span", {
					key: "label",
					style: {
						fontSize: "11px",
						color: "var(--dsw-alias-label-tertiary, inherit)",
						marginRight: "2px"
					}
				}, t("textSize")),
				react.createElement("button", {
					key: "minus",
					type: "button",
					title: "A−",
					onClick: () => fontStep(-1),
					style: toolbarButtonStyle(false)
				}, "A−"),
				react.createElement("span", {
					key: "size",
					style: {
						fontSize: "11px",
						minWidth: "20px",
						textAlign: "center",
						color: "var(--dsw-alias-label-secondary, inherit)"
					}
				}, String(view.fontSize)),
				react.createElement("button", {
					key: "plus",
					type: "button",
					title: "A+",
					onClick: () => fontStep(1),
					style: toolbarButtonStyle(false)
				}, "A+")
			];
			for (const size of sizes) buttons.push(react.createElement("button", {
				key: `pad-${size.value}`,
				type: "button",
				title: `${size.value}px`,
				onClick: () => paddingStep(size.value),
				style: toolbarButtonStyle(view.rowPadding === size.value)
			}, size.label));
			buttons.push(react.createElement("button", {
				key: "pin",
				type: "button",
				title: t("pinTitle"),
				onClick: togglePin,
				style: toolbarButtonStyle(view.pinOpen)
			}, view.pinOpen ? t("unpin") : t("pin")));
			return react.createElement("div", {
				style: toolbarStyle()
			}, ...buttons);
		}

		function ApprovalActions({ interaction, t }) {
			const [busy, setBusy] = react.useState(false);
			const [error, setError] = react.useState("");
			const answer = (outcome) => {
				if (busy) return;
				setBusy(true);
				setError("");
				try {
					Promise.resolve(interaction.answer(outcome)).catch(() => {
						setBusy(false);
						setError(t("answerFailed"));
					});
				} catch {
					setBusy(false);
					setError(t("answerFailed"));
				}
			};
			const children = [react.createElement("button", {
				key: "allow",
				type: "button",
				disabled: busy,
				onClick: (event) => {
					event.stopPropagation();
					answer("allowed-once");
				},
				style: actionButtonStyle(true)
			}, t("allowOnce")), react.createElement("button", {
				key: "reject",
				type: "button",
				disabled: busy,
				onClick: (event) => {
					event.stopPropagation();
					answer("rejected");
				},
				style: actionButtonStyle(false)
			}, t("reject"))];
			if (error !== "") children.push(react.createElement("span", {
				key: "error",
				style: {
					fontSize: "11px",
					color: "var(--dsw-alias-state-error-primary, #d9534f)"
				}
			}, error));
			return react.createElement("div", {
				style: actionsStyle()
			}, ...children);
		}

		function SessionRow({ row, t, settings: view }) {
			const pending = row.kind === "pending";
			const label = pending ? kindLabel(row.interaction, t) : t("completed");
			const detail = pending ? detailOf(row.interaction) : "";
			const approval = pending
				&& row.interaction !== null
				&& typeof row.interaction === "object"
				&& row.interaction.kind === "approval";
			const answerable = approval && typeof row.interaction.answer === "function" && row.interaction.answerable !== false;
			const children = [react.createElement("span", {
				key: "head",
				style: headStyle()
			}, react.createElement("span", {
				style: titleStyle(view.fontSize)
			}, row.title), react.createElement("span", {
				style: badgeStyle(view.fontSize)
			}, label))];
			if (detail !== "") children.push(react.createElement("span", {
				key: "detail",
				style: detailStyle(view.fontSize)
			}, detail));
			else if (row.subagent) children.push(react.createElement("span", {
				key: "subagent",
				style: detailStyle(view.fontSize)
			}, t("subagent")));
			if (answerable) children.push(react.createElement(ApprovalActions, {
				key: "actions",
				interaction: row.interaction,
				t
			}));
			else if (approval) children.push(react.createElement("span", {
				key: "answered",
				style: detailStyle(view.fontSize)
			}, t("answered")));
			return react.createElement("div", {
				"data-notification-row": row.kind,
				role: "button",
				tabIndex: 0,
				onClick: () => openSession(row.sessionId),
				onKeyDown: (event) => {
					if (event.target !== event.currentTarget) return;
					if (event.key === "Enter" || event.key === " ") {
						event.preventDefault();
						openSession(row.sessionId);
					}
				},
				title: `${row.title} — ${label}`,
				style: rowStyle(view.fontSize, view.rowPadding, pending)
			}, ...children);
		}

		function sectionLabel(key, count, t, size) {
			return react.createElement("div", {
				key: `section-${key}`,
				style: sectionStyle(size)
			}, `${t(key)} · ${count}`);
		}

		function NotificationsBody({ t }) {
			const state = react.useSyncExternalStore(subscribe, getSnapshot);
			const rows = rowsOf(state);
			const pending = rows.filter((row) => row.kind === "pending");
			const completed = rows.filter((row) => row.kind === "completed");
			const children = [react.createElement(Toolbar, {
				key: "toolbar",
				t,
				settings: state.settings
			})];
			if (rows.length === 0) children.push(react.createElement("div", {
				key: "empty",
				style: emptyStyle()
			}, t("empty")));
			if (pending.length > 0) {
				children.push(sectionLabel("pendingHeading", pending.length, t, state.settings.fontSize));
				for (const row of pending) children.push(react.createElement(SessionRow, {
					key: row.sessionId,
					row,
					t,
					settings: state.settings
				}));
			}
			if (completed.length > 0) {
				children.push(sectionLabel("completedHeading", completed.length, t, state.settings.fontSize));
				for (const row of completed) children.push(react.createElement(SessionRow, {
					key: row.sessionId,
					row,
					t,
					settings: state.settings
				}));
			}
			return react.createElement("div", {
				"data-rightbar-notifications": "",
				style: {
					display: "flex",
					flexDirection: "column",
					gap: "6px",
					height: "100%",
					boxSizing: "border-box",
					padding: "10px",
					overflowY: "auto",
					overflowX: "hidden"
				}
			}, ...children);
		}

		function FooterBell({ wide, t }) {
			const state = react.useSyncExternalStore(subscribe, getSnapshot);
			const count = pendingCountOf(state);
			const children = [react.createElement("span", {
				key: "icon",
				style: {
					display: "inline-flex",
					flex: "0 0 auto"
				}
			}, react.createElement(BellIcon))];
			if (count > 0) children.push(react.createElement("span", {
				key: "count",
				style: {
					display: "inline-flex",
					alignItems: "center",
					justifyContent: "center",
					minWidth: "16px",
					height: "16px",
					padding: "0 4px",
					borderRadius: "999px",
					fontSize: "10px",
					fontWeight: 700,
					lineHeight: "16px",
					background: "var(--dsw-alias-state-business-primary, #4d6bfe)",
					color: "var(--dsw-alias-label-on-business, #fff)"
				}
			}, String(count)));
			if (wide) children.push(react.createElement("span", {
				key: "label",
				style: {
					overflow: "hidden",
					textOverflow: "ellipsis",
					whiteSpace: "nowrap",
					fontSize: "12px"
				}
			}, t("title")));
			return react.createElement("button", {
				type: "button",
				onClick: openTab,
				title: t("title"),
				"aria-label": count > 0 ? `${t("title")} (${count})` : t("title"),
				style: {
					display: "flex",
					alignItems: "center",
					justifyContent: wide ? "flex-start" : "center",
					gap: "8px",
					width: "100%",
					minHeight: "30px",
					padding: wide ? "4px 8px" : "4px",
					border: "none",
					borderRadius: "6px",
					background: "transparent",
					color: "var(--dsw-alias-label-secondary, inherit)",
					font: "inherit",
					cursor: "pointer"
				}
			}, ...children);
		}

		function SidebarToggleBadge() {
			const state = react.useSyncExternalStore(subscribe, getSnapshot);
			const count = pendingCountOf(state);
			if (count === 0) return null;
			return react.createElement("span", {
				"data-rightbar-notifications-badge": "",
				style: {
					display: "inline-flex",
					alignItems: "center",
					justifyContent: "center",
					minWidth: "14px",
					height: "14px",
					padding: "0 4px",
					marginLeft: "4px",
					borderRadius: "999px",
					fontSize: "9px",
					fontWeight: 700,
					lineHeight: "14px",
					background: "var(--dsw-alias-state-business-primary, #4d6bfe)",
					color: "var(--dsw-alias-label-on-business, #fff)"
				}
			}, String(count));
		}

		function BellIcon() {
			return react.createElement("svg", {
				viewBox: "0 0 24 24",
				width: 16,
				height: 16,
				fill: "none",
				stroke: "currentColor",
				strokeWidth: 1.8,
				strokeLinecap: "round",
				strokeLinejoin: "round",
				"aria-hidden": true
			}, react.createElement("path", { d: "M18 8a6 6 0 1 0-12 0c0 6-3 6-3 8h18c0-2-3-2-3-8" }), react.createElement("path", { d: "M10 20a2 2 0 0 0 4 0" }));
		}

		/** Required services: slots/locale, the right Sidebar, and the Session facts. */
		const inject = [
			"slots",
			"locale",
			"sidebarRight",
			"sidebarRightTabs",
			"uiSession",
			"uiSession.sessionStatus",
			"sessions",
			"uiWorkspace"
		];

		/**
		 * Register the tab type, its body and title, the left-Sidebar entries and
		 * follow the Session status to open the panel when someone waits for you.
		 * @param ctx - client root context.
		 */
		function apply(ctx) {
			root = ctx;
			ctx.effect(() => ctx.locale.register(LOCALE_NS, LOCALE_DICTIONARY), "rightbar-notifications: locale");
			ctx.effect(() => {
				const read = () => readState();
				const offStatus = ctx.uiSession.sessionStatus.subscribe(read);
				const offList = ctx.sessions.list.subscribe(read);
				read();
				return () => {
					offStatus();
					offList();
				};
			}, "rightbar-notifications: status");
			ctx.inject(["configForms"], (scope) => scope.effect(() => {
				let form;
				try {
					form = scope.configForms.get(ENTRY_ID);
				} catch {
					form = void 0;
				}
				if (form === void 0) return;
				configForm = form;
				let off;
				try {
					off = form.subscribe(() => readSettings(form));
				} catch {
					off = void 0;
				}
				readSettings(form);
				return () => {
					configForm = null;
					if (typeof off === "function") off();
				};
			}, "rightbar-notifications: config"));
			const t = ctx.locale.bind(LOCALE_NS);
			ctx.effect(() => ctx.sidebarRightTabs.register({
				id: TAB_ID,
				kind: TAB_KIND,
				title: () => t("title"),
				guide: [{
					id: TAB_ID,
					order: 30,
					title: () => t("title"),
					description: () => t("description"),
					icon: BellIcon
				}]
			}), "rightbar-notifications: tab type");
			ctx.effect(() => ctx.slots.inject("sidebar.right.pane.tab", () => ctx.slots.register({
				name: "sidebar.right.pane.tab",
				key: TAB_ID,
				locale: LOCALE_NS
			}, NotificationsBody)), "rightbar-notifications: body");
			ctx.effect(() => ctx.slots.inject("sidebar.right.pane.tab.title", () => ctx.slots.register({
				name: "sidebar.right.pane.tab.title",
				key: TAB_ID,
				locale: LOCALE_NS
			}, NotificationsTitle)), "rightbar-notifications: title");
			ctx.effect(() => ctx.slots.inject("sidebar.footer.action", () => ctx.slots.register({
				name: "sidebar.footer.action",
				id: TAB_ID,
				order: 20,
				label: () => t("title"),
				locale: LOCALE_NS
			}, FooterBell)), "rightbar-notifications: footer action");
			ctx.effect(() => ctx.slots.inject("sidebar.toggle.badge", () => ctx.slots.register({
				name: "sidebar.toggle.badge"
			}, SidebarToggleBadge)), "rightbar-notifications: collapsed badge");
			ctx.effect(() => {
				const pendingSessions = () => {
					const next = new Set();
					for (const [sessionId, value] of snapshot.status) {
						if (value !== null && typeof value === "object" && value.pendingInteraction !== void 0 && value.pendingInteraction !== null) next.add(sessionId);
					}
					return next;
				};
				let previous = new Set();
				const check = () => {
					const next = pendingSessions();
					const added = [...next].filter((sessionId) => !previous.has(sessionId));
					previous = next;
					if (added.length === 0 || settings.autoOpen === false) return;
					let mounted;
					try {
						mounted = ctx.sidebarRight.mounted.getSnapshot();
					} catch {
						mounted = void 0;
					}
					if (mounted === void 0) return;
					let away = false;
					try {
						away = typeof document !== "undefined" && (document.visibilityState !== "visible" || !document.hasFocus());
					} catch {
						away = false;
					}
					if (!away && added.every((sessionId) => sessionId === mounted)) return;
					openTab();
				};
				const off = ctx.uiSession.sessionStatus.subscribe(check);
				check();
				return off;
			}, "rightbar-notifications: auto-open");
			ctx.effect(() => {
				const ensure = () => {
					if (settings.pinOpen !== true) return;
					let mounted;
					try {
						mounted = ctx.sidebarRight.mounted.getSnapshot();
					} catch {
						mounted = void 0;
					}
					if (mounted === void 0) return;
					openTab();
				};
				const off = ctx.sidebarRight.mounted.subscribe(ensure);
				ensure();
				return off;
			}, "rightbar-notifications: pin");
		}

		exports.BellIcon = BellIcon;
		exports.FooterBell = FooterBell;
		exports.NotificationsBody = NotificationsBody;
		exports.NotificationsTitle = NotificationsTitle;
		exports.SidebarToggleBadge = SidebarToggleBadge;
		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	}
});
