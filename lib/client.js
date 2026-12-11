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
				pinned: "Pinned",
				pinSession: "Pin session",
				unpinSession: "Unpin session",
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
				pinned: "Закреплённые",
				pinSession: "Закрепить сеанс",
				unpinSession: "Открепить сеанс",
				pinTitle: "Держать панель открытой"
			},
			ja: {
				title: "通知",
				description: "承認待ちや質問、終了したセッションを右サイドバーに表示します",
				pendingHeading: "あなたの対応待ち",
				completedHeading: "完了",
				approval: "承認",
				question: "質問",
				planReview: "プラン確認",
				action: "アクション",
				completed: "完了",
				empty: "現在対応が必要なものはありません",
				subagent: "サブエージェント",
				allowOnce: "一度許可",
				reject: "拒否",
				answered: "回答済み",
				answerFailed: "応答できませんでした — セッションを開いてください",
				textSize: "文字",
				small: "S",
				medium: "M",
				large: "L",
				pin: "ピン留め",
				unpin: "ピン解除",
				pinned: "固定済み",
				pinSession: "セッションを固定",
				unpinSession: "固定を解除",
				pinTitle: "パネルを開いたままにする"
			},
			es: {
				title: "Notificaciones",
				description: "Aprobaciones y preguntas pendientes, además de sesiones terminadas",
				pendingHeading: "Te esperan",
				completedHeading: "Terminadas",
				approval: "Aprobación",
				question: "Pregunta",
				planReview: "Revisión del plan",
				action: "Acción",
				completed: "Terminada",
				empty: "Nada requiere tu atención ahora",
				subagent: "Subagente",
				allowOnce: "Permitir una vez",
				reject: "Rechazar",
				answered: "Respondida",
				answerFailed: "No se pudo responder — abre la sesión",
				textSize: "Texto",
				small: "S",
				medium: "M",
				large: "L",
				pin: "Fijar",
				unpin: "Desfijar",
				pinned: "Fijadas",
				pinSession: "Fijar sesión",
				unpinSession: "Desfijar sesión",
				pinTitle: "Mantener el panel abierto"
			},
			fr: {
				title: "Notifications",
				description: "Approbations et questions en attente, ainsi que les sessions terminées",
				pendingHeading: "En attente de vous",
				completedHeading: "Terminées",
				approval: "Approbation",
				question: "Question",
				planReview: "Revue du plan",
				action: "Action",
				completed: "Terminée",
				empty: "Rien ne requiert votre attention",
				subagent: "Sous-agent",
				allowOnce: "Autoriser une fois",
				reject: "Refuser",
				answered: "Répondu",
				answerFailed: "Impossible de répondre — ouvrez la session",
				textSize: "Texte",
				small: "S",
				medium: "M",
				large: "L",
				pin: "Épingler",
				unpin: "Détacher",
				pinned: "Épinglées",
				pinSession: "Épingler la session",
				unpinSession: "Désépingler la session",
				pinTitle: "Garder le panneau ouvert"
			},
			de: {
				title: "Benachrichtigungen",
				description: "Ausstehende Genehmigungen und Fragen sowie beendete Sitzungen",
				pendingHeading: "Wartet auf dich",
				completedHeading: "Beendet",
				approval: "Genehmigung",
				question: "Frage",
				planReview: "Planprüfung",
				action: "Aktion",
				completed: "Beendet",
				empty: "Nichts erfordert gerade deine Aufmerksamkeit",
				subagent: "Subagent",
				allowOnce: "Einmal erlauben",
				reject: "Ablehnen",
				answered: "Beantwortet",
				answerFailed: "Antwort fehlgeschlagen — Sitzung öffnen",
				textSize: "Text",
				small: "S",
				medium: "M",
				large: "L",
				pin: "Anheften",
				unpin: "Lösen",
				pinned: "Angeheftet",
				pinSession: "Sitzung anheften",
				unpinSession: "Sitzung lösen",
				pinTitle: "Panel geöffnet halten"
			},
			pt: {
				title: "Notificações",
				description: "Aprovações e perguntas pendentes, além de sessões concluídas",
				pendingHeading: "Esperando por você",
				completedHeading: "Concluídas",
				approval: "Aprovação",
				question: "Pergunta",
				planReview: "Revisão do plano",
				action: "Ação",
				completed: "Concluída",
				empty: "Nada requer sua atenção agora",
				subagent: "Subagente",
				allowOnce: "Permitir uma vez",
				reject: "Rejeitar",
				answered: "Respondida",
				answerFailed: "Não foi possível responder — abra a sessão",
				textSize: "Texto",
				small: "S",
				medium: "M",
				large: "L",
				pin: "Fixar",
				unpin: "Desafixar",
				pinned: "Fixadas",
				pinSession: "Fixar sessão",
				unpinSession: "Desafixar sessão",
				pinTitle: "Manter o painel aberto"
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
				pinned: "已固定",
				pinSession: "固定会话",
				unpinSession: "取消固定",
				pinTitle: "保持面板打开"
			}
		};

		/** Fallback copy when a slot does not hand the locale `t` seat. */
		function fallbackTranslate(key) {
			return LOCALE_DICTIONARY.en[key] ?? key;
		}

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
		const EMPTY_STATUS = /* @__PURE__ */ new Map();
		const EMPTY_LIST = {
			ids: [],
			byId: {}
		};

		// ---- settings --------------------------------------------------------
		let root = null;
		let configForm = null;
		let settings = {
			...DEFAULT_SETTINGS
		};
		const settingsListeners = /* @__PURE__ */ new Set();

		function subscribeSettings(listener) {
			settingsListeners.add(listener);
			return () => {
				settingsListeners.delete(listener);
			};
		}

		function getSettingsSnapshot() {
			return settings;
		}

		function publishSettings(next) {
			settings = next;
			for (const listener of [...settingsListeners]) {
				try {
					listener();
				} catch {}
			}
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
			publishSettings({
				autoOpen: fields.autoOpen !== false,
				showCompleted: fields.showCompleted !== false,
				pinOpen: fields.pinOpen === true,
				fontSize: clampNumber(fields.fontSize, DEFAULT_SETTINGS.fontSize, FONT_MIN, FONT_MAX),
				rowPadding: clampNumber(fields.rowPadding, DEFAULT_SETTINGS.rowPadding, PADDING_MIN, PADDING_MAX)
			});
		}

		/** Persist one setting through the plugin's own form, with an immediate local value. */
		function writeSetting(field, value) {
			publishSettings({
				...settings,
				[field]: value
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

		function rowStyle(size, padding, tone) {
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
				borderLeftColor: tone === "pending" ? "var(--dsw-alias-state-business-primary, #4d6bfe)" : tone === "pinned" ? "#2A9468" : "var(--dsw-alias-label-tertiary, #8a8f98)",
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

		function badgeStyle(size, tone) {
			return {
				flex: "0 0 auto",
				padding: "0 6px",
				borderRadius: "999px",
				fontSize: `${Math.max(9, size - 3)}px`,
				lineHeight: "16px",
				fontWeight: 600,
				letterSpacing: "0.015em",
				color: tone === "pinned" ? "#0F5132" : "var(--dsw-alias-label-secondary, inherit)",
				background: tone === "pinned" ? "rgba(42, 148, 104, 0.18)" : "var(--dsw-alias-bg-module-platform, rgba(127, 127, 127, 0.12))"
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

		function bellCountStyle() {
			return {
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
			};
		}

		function pinnedCountStyle() {
			return {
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
				background: "#14805A",
				color: "#FFFFFF"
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

		/** Rows derived from the Session status and catalog hooks, pending first. */
		function rowsOf(status, list, showCompleted, pinnedIds, archivedIds) {
			const byId = list !== null && typeof list === "object" && list.byId !== null ? list.byId : {};
			const ids = list !== null && typeof list === "object" && Array.isArray(list.ids) ? list.ids : [];
			const order = new Map(ids.map((id, index) => [id, index]));
			const pinned = new Set(Array.isArray(pinnedIds) ? pinnedIds : []);
			const archived = new Set(Array.isArray(archivedIds) ? archivedIds : []);
			const rows = [];
			for (const [sessionId, value] of status) {
				if (value === null || typeof value !== "object") continue;
				const summary = byId[sessionId];
				const row = {
					sessionId,
					title: summary !== null && typeof summary === "object" && typeof summary.displayTitle === "string" ? summary.displayTitle : String(sessionId),
					subagent: summary !== null && typeof summary === "object" && (summary.origin === "subagent" || summary.parentId !== void 0),
					pinned: pinned.has(sessionId),
					archived: archived.has(sessionId)
				};
				if (value.pendingInteraction !== void 0 && value.pendingInteraction !== null) rows.push({
					...row,
					kind: "pending",
					interaction: value.pendingInteraction
				});
				else if (value.completionUnread === true && showCompleted !== false && !row.pinned) rows.push({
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

		/** Pinned Sessions that do not currently have a pending interaction. */
		function pinnedRows(status, list, pinnedIds, archivedIds) {
			const byId = list !== null && typeof list === "object" && list.byId !== null ? list.byId : {};
			const archived = new Set(Array.isArray(archivedIds) ? archivedIds : []);
			const rows = [];
			for (const sessionId of Array.isArray(pinnedIds) ? pinnedIds : []) {
				const summary = byId[sessionId];
				if (summary === null || typeof summary !== "object") continue;
				if (summary.origin === "subagent" || summary.parentId !== void 0) continue;
				const value = status.get(sessionId);
				if (value !== null && typeof value === "object" && value.pendingInteraction !== void 0 && value.pendingInteraction !== null) continue;
				rows.push({
					sessionId,
					title: typeof summary.displayTitle === "string" && summary.displayTitle !== "" ? summary.displayTitle : String(sessionId),
					subagent: false,
					kind: "pinned",
					pinned: true,
					archived: archived.has(sessionId)
				});
			}
			return rows;
		}

		function pendingCount(status) {
			let count = 0;
			for (const value of status.values()) {
				if (value !== null && typeof value === "object" && value.pendingInteraction !== void 0 && value.pendingInteraction !== null) count += 1;
			}
			return count;
		}

		function NotificationsTitle({ t = fallbackTranslate, useSessionStatus }) {
			const status = typeof useSessionStatus === "function" ? useSessionStatus((status) => status) : EMPTY_STATUS;
			const count = pendingCount(status);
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

		function PinIcon({ active = false }) {
			return react.createElement("svg", {
				viewBox: "0 0 24 24",
				width: 16,
				height: 16,
				fill: active ? "currentColor" : "none",
				stroke: "currentColor",
				strokeWidth: 1.8,
				strokeLinecap: "round",
				strokeLinejoin: "round",
				"aria-hidden": true
			}, react.createElement("path", { d: "M9 4h6l-1 5 3 3v2H7v-2l3-3-1-5z" }), react.createElement("path", { d: "M12 14v7" }), react.createElement("path", { d: "M8 21h8" }));
		}

		function setPinned(sessionId, pinned) {
			try {
				const operation = pinned ? root.uiWorkspace.unpinSession(sessionId) : root.uiWorkspace.pinSession(sessionId);
				if (operation !== null && typeof operation === "object" && typeof operation.catch === "function") {
					operation.catch(() => {});
				}
			} catch {}
		}

		function PinButton({ sessionId, t = fallbackTranslate, useWorkspaces }) {
			const workspaces = typeof useWorkspaces === "function" ? useWorkspaces((value) => value) : {
				pinnedSessionIds: []
			};
			const pinned = Array.isArray(workspaces.pinnedSessionIds) && workspaces.pinnedSessionIds.includes(sessionId);
			const label = pinned ? t("unpinSession") : t("pinSession");
			return react.createElement("button", {
				type: "button",
				onClick: () => {
					if (typeof sessionId === "string") setPinned(sessionId, pinned);
				},
				title: label,
				"aria-label": label,
				"aria-pressed": pinned,
				style: {
					display: "inline-flex",
					alignItems: "center",
					justifyContent: "center",
					height: "28px",
					width: "30px",
					padding: 0,
					border: "1px solid",
					borderColor: pinned ? "#2A9468" : "transparent",
					borderRadius: "6px",
					background: pinned ? "rgba(20, 128, 90, 0.12)" : "transparent",
					color: pinned ? "#14805A" : "var(--dsw-alias-label-secondary, inherit)",
					cursor: "pointer"
				}
			}, react.createElement(PinIcon, {
				active: pinned
			}));
		}

		function SessionRow({ row, t, settings: view, onUnpin }) {
			const pinned = row.pinned === true;
			const pending = row.kind === "pending";
			const label = row.kind === "pinned" ? t("pinned") : pending ? kindLabel(row.interaction, t) : t("completed");
			const detail = pending ? detailOf(row.interaction) : "";
			const approval = pending
				&& row.interaction !== null
				&& typeof row.interaction === "object"
				&& row.interaction.kind === "approval";
			const answerable = approval && typeof row.interaction.answer === "function" && row.interaction.answerable !== false;
			const badges = [react.createElement("span", {
				key: "badge",
				style: badgeStyle(view.fontSize, row.kind === "pinned" ? "pinned" : void 0)
			}, label)];
			if (pending && pinned) badges.push(react.createElement("span", {
				key: "pin-badge",
				style: badgeStyle(view.fontSize, "pinned")
			}, t("pinned")));
			const children = [react.createElement("span", {
				key: "head",
				style: headStyle()
			}, react.createElement("span", {
				style: titleStyle(view.fontSize)
			}, row.title), ...badges)];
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
			if (pinned) children.push(react.createElement("div", {
				key: "pin-actions",
				style: actionsStyle()
			}, react.createElement("button", {
				type: "button",
				title: t("unpinSession"),
				"aria-label": t("unpinSession"),
				onClick: (event) => {
					event.stopPropagation();
					if (typeof onUnpin === "function") onUnpin();
				},
				style: {
					...actionButtonStyle(false),
					display: "inline-flex",
					alignItems: "center",
					justifyContent: "center",
					padding: "2px 7px",
					gap: "3px"
				}
			}, react.createElement(PinIcon, { active: true }), t("unpinSession"))));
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
				style: {
					...rowStyle(view.fontSize, view.rowPadding, row.kind === "pinned" ? "pinned" : pending ? "pending" : "completed"),
					...(row.archived ? {
						opacity: 0.62
					} : {})
				}
			}, ...children);
		}

		function sectionLabel(key, count, t, size, tone) {
			const styleValue = sectionStyle(size);
			if (tone === "pinned") styleValue.color = "#2A9468";
			return react.createElement("div", {
				key: `section-${key}`,
				style: styleValue
			}, `${t(key)} · ${count}`);
		}

		function NotificationsBody({ t = fallbackTranslate, useSessionStatus, useSessions, useWorkspaces }) {
			const status = typeof useSessionStatus === "function" ? useSessionStatus((status) => status) : EMPTY_STATUS;
			const list = typeof useSessions === "function" ? useSessions((list) => list) : EMPTY_LIST;
			const workspaces = typeof useWorkspaces === "function" ? useWorkspaces((value) => value) : {
				pinnedSessionIds: [],
				archivedSessionIds: []
			};
			const view = react.useSyncExternalStore(subscribeSettings, getSettingsSnapshot);
			const pinnedIds = Array.isArray(workspaces.pinnedSessionIds) ? workspaces.pinnedSessionIds : [];
			const pinned = pinnedRows(status, list, pinnedIds, workspaces.archivedSessionIds);
			const rows = rowsOf(status, list, view.showCompleted, pinnedIds, workspaces.archivedSessionIds);
			const pending = rows.filter((row) => row.kind === "pending");
			const completed = rows.filter((row) => row.kind === "completed");
			const unlock = (sessionId) => {
				try {
					const operation = root.uiWorkspace.unpinSession(sessionId);
					if (operation !== null && typeof operation === "object" && typeof operation.catch === "function") operation.catch(() => {});
				} catch {}
			};
			const children = [react.createElement(Toolbar, {
				key: "toolbar",
				t,
				settings: view
			})];
			if (pinned.length === 0 && rows.length === 0) children.push(react.createElement("div", {
				key: "empty",
				style: emptyStyle()
			}, t("empty")));
			if (pinned.length > 0) {
				children.push(sectionLabel("pinned", pinned.length, t, view.fontSize, "pinned"));
				for (const row of pinned) children.push(react.createElement(SessionRow, {
					key: row.sessionId,
					row,
					t,
					settings: view,
					onUnpin: () => unlock(row.sessionId)
				}));
			}
			if (pending.length > 0) {
				children.push(sectionLabel("pendingHeading", pending.length, t, view.fontSize));
				for (const row of pending) children.push(react.createElement(SessionRow, {
					key: row.sessionId,
					row,
					t,
					settings: view,
					onUnpin: row.pinned ? () => unlock(row.sessionId) : void 0
				}));
			}
			if (completed.length > 0) {
				children.push(sectionLabel("completedHeading", completed.length, t, view.fontSize));
				for (const row of completed) children.push(react.createElement(SessionRow, {
					key: row.sessionId,
					row,
					t,
					settings: view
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

		function HeaderBell({ t = fallbackTranslate, useSessionStatus, useWorkspaces }) {
			const status = typeof useSessionStatus === "function" ? useSessionStatus((status) => status) : EMPTY_STATUS;
			const workspaces = typeof useWorkspaces === "function" ? useWorkspaces((value) => value) : {
				pinnedSessionIds: []
			};
			const view = react.useSyncExternalStore(subscribeSettings, getSettingsSnapshot);
			const mountedSource = root !== null && root.sidebarRight !== void 0 && root.sidebarRight.mounted !== void 0 ? root.sidebarRight.mounted : {
				subscribe: () => () => {},
				getSnapshot: () => void 0
			};
			const mounted = react.useSyncExternalStore(mountedSource.subscribe, mountedSource.getSnapshot);
			const previous = react.useRef(/* @__PURE__ */ new Set());
			react.useEffect(() => {
				const next = new Set();
				for (const [sessionId, value] of status) {
					if (value !== null && typeof value === "object" && value.pendingInteraction !== void 0 && value.pendingInteraction !== null) next.add(sessionId);
				}
				const added = [...next].filter((sessionId) => !previous.current.has(sessionId));
				previous.current = next;
				if (added.length === 0 || view.autoOpen === false) return;
				if (mounted === void 0) return;
				let away = false;
				try {
					away = typeof document !== "undefined" && (document.visibilityState !== "visible" || !document.hasFocus());
				} catch {
					away = false;
				}
				if (!away && added.every((sessionId) => sessionId === mounted)) return;
				openTab();
			}, [status, view.autoOpen, mounted]);
			react.useEffect(() => {
				if (view.pinOpen === true && mounted !== void 0) openTab();
			}, [view.pinOpen, mounted]);
			const count = pendingCount(status);
			const pinnedCount = Array.isArray(workspaces.pinnedSessionIds) ? workspaces.pinnedSessionIds.length : 0;
			const label = [count > 0 ? `${t("title")} (${count})` : t("title"), pinnedCount > 0 ? `${t("pinned")}: ${pinnedCount}` : ""].filter(Boolean).join(" · ");
			const children = [react.createElement(BellIcon, { key: "icon" })];
			if (count > 0) children.push(react.createElement("span", {
				key: "count",
				style: bellCountStyle()
			}, String(count)));
			if (pinnedCount > 0) children.push(react.createElement("span", {
				key: "pinned-count",
				style: pinnedCountStyle()
			}, String(pinnedCount)));
			return react.createElement("button", {
				type: "button",
				onClick: openTab,
				title: label,
				"aria-label": label,
				style: {
					display: "inline-flex",
					alignItems: "center",
					gap: "4px",
					height: "28px",
					padding: "0 6px",
					border: "none",
					borderRadius: "6px",
					background: "transparent",
					color: "var(--dsw-alias-label-secondary, inherit)",
					font: "inherit",
					cursor: "pointer"
				}
			}, ...children);
		}

		function FooterBell({ wide, t = fallbackTranslate, useSessionStatus, useWorkspaces }) {
			const status = typeof useSessionStatus === "function" ? useSessionStatus((status) => status) : EMPTY_STATUS;
			const workspaces = typeof useWorkspaces === "function" ? useWorkspaces((value) => value) : {
				pinnedSessionIds: []
			};
			const count = pendingCount(status);
			const pinnedCount = Array.isArray(workspaces.pinnedSessionIds) ? workspaces.pinnedSessionIds.length : 0;
			const label = [count > 0 ? `${t("title")} (${count})` : t("title"), pinnedCount > 0 ? `${t("pinned")}: ${pinnedCount}` : ""].filter(Boolean).join(" · ");
			const children = [react.createElement("span", {
				key: "icon",
				style: {
					display: "inline-flex",
					flex: "0 0 auto"
				}
			}, react.createElement(BellIcon))];
			if (count > 0) children.push(react.createElement("span", {
				key: "count",
				style: bellCountStyle()
			}, String(count)));
			if (pinnedCount > 0) children.push(react.createElement("span", {
				key: "pinned-count",
				style: pinnedCountStyle()
			}, String(pinnedCount)));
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
				title: label,
				"aria-label": label,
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

		/** Services needed to register the seats and navigate/open the panel. */
		const inject = [
			"slots",
			"locale",
			"sidebarRight",
			"sidebarRightTabs",
			"uiWorkspace"
		];

		/**
		 * Register the tab type, its body and title, plus the left-Sidebar bell.
		 * Status comes through the standard `useSessionStatus` hook so no service
		 * named `uiSession.sessionStatus` is required (DSH 0.2.2 exposes it as a
		 * slot hook, not a Cordis service).
		 * @param ctx - client root context.
		 */
		function apply(ctx) {
			root = ctx;
			ctx.effect(() => ctx.locale.register(LOCALE_NS, LOCALE_DICTIONARY), "rightbar-notifications: locale");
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
			ctx.effect(() => ctx.slots.inject("conversation.session.header.utilities", () => ctx.slots.register({
				name: "conversation.session.header.utilities",
				id: `${TAB_ID}:pin`,
				order: 29,
				label: () => t("pinSession"),
				locale: LOCALE_NS
			}, PinButton)), "rightbar-notifications: pin action");
			ctx.effect(() => ctx.slots.inject("conversation.session.header.utilities", () => ctx.slots.register({
				name: "conversation.session.header.utilities",
				id: TAB_ID,
				order: 30,
				label: () => t("title"),
				locale: LOCALE_NS
			}, HeaderBell)), "rightbar-notifications: header action");
			ctx.effect(() => ctx.slots.inject("sidebar.footer.action", () => ctx.slots.register({
				name: "sidebar.footer.action",
				id: TAB_ID,
				order: 20,
				label: () => t("title"),
				locale: LOCALE_NS
			}, FooterBell)), "rightbar-notifications: footer action");
		}

		exports.BellIcon = BellIcon;
		exports.FooterBell = FooterBell;
		exports.HeaderBell = HeaderBell;
		exports.NotificationsBody = NotificationsBody;
		exports.PinButton = PinButton;
		exports.PinIcon = PinIcon;
		exports.NotificationsTitle = NotificationsTitle;
		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	}
});
