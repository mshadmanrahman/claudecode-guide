/**
 * Plain-English notes for the Claude Code error lookup.
 *
 * The message list comes from the official error reference. These notes are
 * ours: a short "what it means" and "what to do" for each group of errors, and
 * a fuller note for the errors a new user meets most. Every note was written
 * from the official section it links to, read on the date in CHECKED_ON.
 */

export const CHECKED_ON = '2026-12-31';
export const OFFICIAL_ERRORS_URL = 'https://code.claude.com/docs/en/errors';
export const OFFICIAL_INSTALL_URL = 'https://code.claude.com/docs/en/troubleshoot-install';
export const STATUS_URL = 'https://status.claude.com';

export interface Note {
  /** One or two sentences: what happened, in plain words. */
  means: string;
  /** Steps, most useful first. */
  todo: string[];
  /** Whose side the problem is on, shown as a short label. */
  side: 'Anthropic' | 'Your plan' | 'Your login' | 'Your network' | 'Your request' | 'Your setup' | 'Your organization';
}

/** Fallback note for every group of errors in the official reference. */
export const CATEGORY_NOTES: Record<string, Note> = {
  'Server errors': {
    side: 'Anthropic',
    means: 'The problem is on the server side, not in what you typed. Your work so far is still in the conversation.',
    todo: [
      'Check status.claude.com for an incident.',
      'Wait a minute, then type "try again".',
      'If one model is busy, run /model and pick another one.',
    ],
  },
  'Automatic retries': {
    side: 'Anthropic',
    means: 'The connection broke before Claude could answer. Claude Code already tried again on its own before it showed you this.',
    todo: [
      'Check that your internet connection is up and your computer did not go to sleep.',
      'Type "try again". Your message is still in the conversation.',
      'If it keeps happening, check status.claude.com.',
    ],
  },
  'Usage limits': {
    side: 'Your plan',
    means: 'You reached a limit that belongs to your plan or your account. Nothing is broken.',
    todo: [
      'Read the reset time in the message and wait for it, or',
      'run /usage to see each limit and when it resets.',
      'Run /usage-credits if you want to pay for more usage now.',
    ],
  },
  'Authentication errors': {
    side: 'Your login',
    means: 'Claude Code could not prove who you are. Most of the time your saved login expired or an old API key is in the way.',
    todo: [
      'Run /login and sign in again.',
      'Run /status to see which login or key Claude Code is really using.',
      'If /status shows an API key you did not expect, remove ANTHROPIC_API_KEY from your terminal settings and start Claude Code again.',
    ],
  },
  'Network and connection errors': {
    side: 'Your network',
    means: 'Claude Code could not reach Anthropic over the internet from this computer.',
    todo: [
      'Check that other sites load, then try again.',
      'On an office network or VPN, a proxy or firewall is the usual cause. Send the exact message to your IT team.',
      'Open the official section below for the proxy and certificate settings.',
    ],
  },
  'Request errors': {
    side: 'Your request',
    means: 'The request reached Anthropic but was refused, usually because the conversation, a file or an image is too big, or the model name is wrong.',
    todo: [
      'Run /compact to shrink the conversation, or /clear to start fresh.',
      'Point Claude at a file by its path instead of pasting the whole thing.',
      'If the message names a model, run /model and pick one from the list.',
    ],
  },
  'Command-line errors': {
    side: 'Your setup',
    means: 'The way Claude Code was started, or a command typed into it, is not valid here. This is about flags, folders and commands, not about Claude itself.',
    todo: [
      'Read the message again: it usually names the flag, file or folder that is wrong.',
      'Run claude --version, and update if you are a few versions behind.',
      'Open the official section below for the exact fix.',
    ],
  },
  'Plugin errors': {
    side: 'Your setup',
    means: 'A plugin could not be installed, loaded or updated. Claude Code itself still works.',
    todo: [
      'Run /plugin and open the Installed tab to see the plugin and its state.',
      'Remove the plugin and install it again.',
      'Open the official section below for the exact fix.',
    ],
  },
  'Tool errors': {
    side: 'Your setup',
    means: 'Claude tried to use one of its tools (read a file, run a command, search the web) and the tool refused or failed.',
    todo: [
      'Read the message: it usually names the file, command or site.',
      'Tell Claude what went wrong in plain words and let it try another way.',
      'Open the official section below if the same tool fails again.',
    ],
  },
  'Background session errors': {
    side: 'Your setup',
    means: 'A background session has no terminal of its own, so some commands are refused or behave differently there.',
    todo: [
      'Run the same command in a normal session, where you can answer its questions.',
      'Open the official section below for the exact fix.',
    ],
  },
  'Wrapper and IDE errors': {
    side: 'Your setup',
    means: 'This message comes from the program that starts Claude Code for you, such as VS Code or a terminal helper, and not from Claude Code itself.',
    todo: [
      'Restart the editor or app that shows the message.',
      'Update the Claude Code extension or app.',
      'Open the official section below for the exact fix.',
    ],
  },
  'Rewind warnings and errors': {
    side: 'Your setup',
    means: 'Claude Code could not take the conversation or your files back to an earlier point.',
    todo: [
      'Check whether the files changed outside Claude Code since that point.',
      'If your project uses git, use git to restore the files instead.',
      'Open the official section below for what rewind can and cannot restore.',
    ],
  },
  'Session saving warnings': {
    side: 'Your setup',
    means: 'Claude Code could not save this conversation to disk. You can keep working, but you may not be able to resume it later.',
    todo: [
      'Check that your disk is not full.',
      'Copy anything you need out of the conversation before you close it.',
      'Open the official section below for the exact fix.',
    ],
  },
  'Configuration warnings': {
    side: 'Your setup',
    means: 'A settings file, CLAUDE.md, skill, hook or MCP server entry has a mistake. Claude Code skipped that part and carried on.',
    todo: [
      'Run /status and look under System diagnostics to read the full warning.',
      'Open the file the message names and fix the line it points to.',
      'Open the official section below for the exact fix.',
    ],
  },
  'Other pages': {
    side: 'Your setup',
    means: 'This message is explained on a separate official page for that feature.',
    todo: ['Open the official page below. It goes straight to the section for this message.'],
  },
};

/** Notes for single errors, keyed by the anchor of the official section. */
export const SECTION_NOTES: Record<string, Note> = {
  'api-error-500-internal-server-error': {
    side: 'Anthropic',
    means: 'Something failed on Anthropic\u2019s servers. You did nothing wrong, and your message is still in the conversation.',
    todo: [
      'Check status.claude.com for an incident.',
      'Wait a minute, then type "try again". You do not need to paste a long prompt again.',
      'If it keeps failing and no incident is posted, run /feedback to report it.',
    ],
  },
  'api-error-repeated-529-overloaded-errors': {
    side: 'Anthropic',
    means: 'The model you picked is too busy right now. Claude Code already retried several times before it showed you this.',
    todo: [
      'Run /model and switch to another model. Each model has its own capacity, so another one often works at once.',
      'Or wait a few minutes and try again.',
      'Check status.claude.com for a capacity notice.',
    ],
  },
  'request-timed-out': {
    side: 'Your network',
    means: 'Claude Code waited for an answer and none came in time. A slow or filtered connection is the usual cause.',
    todo: [
      'Try the request again.',
      'If the message names a setting, do what it says.',
      'Run claude --version and update if you are behind. Timeout handling changed in recent versions.',
      'If it happens often on an office network, show the message to your IT team.',
    ],
  },
  'the-response-above-may-be-incomplete': {
    side: 'Your network',
    means: 'The answer stopped halfway: the connection dropped, your computer slept, or the server failed mid-answer. What you see above may be cut off.',
    todo: [
      'Type "continue" or "try again" so Claude finishes the answer.',
      'Keep your computer awake during long answers.',
      'If it repeats, check your connection and status.claude.com.',
    ],
  },
  'youve-hit-your-session-limit': {
    side: 'Your plan',
    means: 'You used up the allowance your plan gives for this period. The message says when it resets. Session and weekly limits are shared by all models.',
    todo: [
      'Wait for the reset time in the message.',
      'If the message names Opus or Sonnet, run /model and switch to a model outside that family to keep working.',
      'Run /usage to see every limit and its reset time.',
      'Run /usage-credits to pay for more usage, or compare plans at claude.com/pricing.',
    ],
  },
  'usage-credits-required-for-1m-context': {
    side: 'Your plan',
    means: 'You picked a model with the larger 1M context window, and your plan needs usage credits turned on to use it.',
    todo: [
      'Run /model and pick the same model without the [1m] ending. The error goes away.',
      'To use the 1M version, run /usage-credits and then start a new session.',
    ],
  },
  'server-is-temporarily-limiting-requests': {
    side: 'Anthropic',
    means: 'Anthropic is slowing requests down for a short time. This is not your plan limit.',
    todo: ['Wait a moment and try again.', 'If it continues, check status.claude.com.'],
  },
  'request-rejected-429': {
    side: 'Your plan',
    means: 'The key or account you are using sent more requests than its rate limit allows.',
    todo: [
      'Run /status and check which login or key is active. A leftover API key can route you through a small limit instead of your subscription.',
      'Run fewer things at once, for example fewer parallel subagents.',
      'If you use an API key, check its limits in the Claude Console.',
    ],
  },
  'youve-hit-your-monthly-spend-limit': {
    side: 'Your plan',
    means: 'You reached the monthly spending cap set for extra usage on your account or organization.',
    todo: [
      'On Pro, Max or Ultra: raise the cap in Settings > Usage on claude.ai, or run /usage-credits.',
      'On Team or Enterprise: ask your admin. /usage-credits sends the request for you.',
      'Or wait for the reset time if the message shows one. /usage lists them.',
    ],
  },
  'credit-balance-is-too-low': {
    side: 'Your plan',
    means: 'Claude Code is paying with an API key, and that key\u2019s prepaid balance has run out.',
    todo: [
      'If you pay for a Claude plan, this is usually a leftover API key. Run /status. If it shows an API key, remove ANTHROPIC_API_KEY from your terminal settings, start Claude Code again and run /login.',
      'If you mean to use the API, add credits at platform.claude.com/settings/billing.',
    ],
  },
  'not-logged-in': {
    side: 'Your login',
    means: 'Claude Code has no login on this computer yet.',
    todo: [
      'Run /login and sign in with your Claude account.',
      'If you expected an API key to work, check that ANTHROPIC_API_KEY is set in the same terminal window.',
    ],
  },
  'invalid-api-key': {
    side: 'Your login',
    means: 'Claude Code is using an API key that Anthropic does not accept. It may be mistyped, deleted, or an old key picked up from a .env file.',
    todo: [
      'Run /status to see where the key comes from.',
      'If you have a Claude plan, remove ANTHROPIC_API_KEY and run /login instead.',
      'If you need the key, create a fresh one in the Claude Console and set it again.',
    ],
  },
  'oauth-token-revoked-or-expired': {
    side: 'Your login',
    means: 'Your saved sign-in is no longer valid. This happens after a long time, a password change, or a sign-out elsewhere.',
    todo: [
      'Run /login and sign in again.',
      'If it asks you to log in every time you start, check that your computer\u2019s clock is right, then see the official section below.',
    ],
  },
  'api-error-401-invalid-authentication-credentials': {
    side: 'Your login',
    means: 'Anthropic rejected the login or key Claude Code sent.',
    todo: [
      'Run /login and sign in again.',
      'Run /status to see which login or key is active, and remove any API key you did not mean to use.',
    ],
  },
  'login-expired': {
    side: 'Your login',
    means: 'Your sign-in ran out and Claude Code could not renew it on its own.',
    todo: ['Run /login and sign in again.', 'If signing in keeps failing, open the official section below.'],
  },
  'your-account-is-on-hold': {
    side: 'Your organization',
    means: 'Anthropic has suspended the Claude account you are signed in with. Signing in again does not clear it.',
    todo: [
      'Open the link in the message to see the reason or to appeal.',
      'If you have another account that is not on hold, run /login with that one.',
    ],
  },
  'this-organization-has-been-disabled': {
    side: 'Your organization',
    means: 'The key or login belongs to an organization that is switched off. Often it is an old key from a past employer or project.',
    todo: [
      'Run /status to see which key or login is active.',
      'Remove the old ANTHROPIC_API_KEY, start Claude Code again and run /login with your current account.',
    ],
  },
  'unable-to-connect-to-api': {
    side: 'Your network',
    means: 'Claude Code could not reach Anthropic at all from this computer.',
    todo: [
      'Check your internet connection and try again.',
      'On an office network or VPN, ask IT whether api.anthropic.com is allowed, and whether you need a proxy setting.',
      'If someone set ANTHROPIC_BASE_URL on this computer, Claude Code is talking to that address instead. Check that it is still right.',
    ],
  },
  'ssl-certificate-errors': {
    side: 'Your network',
    means: 'Your network inspects secure traffic, and Claude Code does not trust the certificate it was shown. This is common on company laptops.',
    todo: [
      'Ask your IT team for the company certificate file, then set NODE_EXTRA_CA_CERTS to its path.',
      'Do not turn certificate checking off. That removes the protection for everything Claude Code sends.',
    ],
  },
  'prompt-is-too-long': {
    side: 'Your request',
    means: 'The conversation, plus your files and setup, no longer fits in the model\u2019s memory for one request.',
    todo: [
      'Run /compact to shrink the conversation and keep going.',
      'Or run /clear to start fresh, and give Claude a short summary of where you were.',
      'Run /context to see what is taking the space. Large pasted files and many MCP servers are the usual cause.',
    ],
  },
  'context-exceeds-the-token-limit': {
    side: 'Your request',
    means: 'The conversation grew past the model\u2019s memory limit.',
    todo: [
      'Send your next message. With auto-compact on, Claude Code shrinks the conversation for you.',
      'If it still fails, run /compact, or /clear to start over.',
    ],
  },
  'request-too-large': {
    side: 'Your request',
    means: 'The request is over the 32 MB size limit, usually because of images, PDFs or very large pasted text.',
    todo: [
      'Run /compact. It drops the images and attachments that built up.',
      'If the message says compacting cannot make it fit, press Esc twice to step back before the large paste, or run /clear.',
      'Give Claude the path to a large file instead of pasting it.',
    ],
  },
  'image-was-too-large': {
    side: 'Your request',
    means: 'An image you attached is bigger than the model accepts.',
    todo: [
      'Take a tighter screenshot of the part that matters, or resize the image, and paste it again.',
      'If you have many images in the conversation, run /compact or start a new session.',
    ],
  },
  'pdf-errors': {
    side: 'Your request',
    means: 'The PDF is too big, password-protected or damaged.',
    todo: [
      'For a big PDF, ask Claude to read a page range instead of the whole file.',
      'For a protected or broken PDF, remove the password or export it again from the app that made it.',
    ],
  },
  'theres-an-issue-with-the-selected-model': {
    side: 'Your request',
    means: 'The model name Claude Code is set to use is not one your account can use. It may be mistyped, retired, or not in your plan.',
    todo: [
      'Run /model and pick a model from the list.',
      'If the wrong model keeps coming back, an old model name is saved in your settings. Open the official section below for where to look.',
    ],
  },
  'claude-opus-is-not-available-with-the-claude-pro-plan': {
    side: 'Your plan',
    means: 'The model you picked is not included in your plan.',
    todo: [
      'Run /model and pick a model your plan includes.',
      'If you just upgraded, run /logout and then /login so Claude Code sees the new plan.',
    ],
  },
  'no-response-from-api': {
    side: 'Your network',
    means: 'Claude Code sent your message and heard nothing back in time. It already tried again before showing this.',
    todo: [
      'Type "try again". Your message is still in the conversation.',
      'If it repeats, treat it as a network or proxy problem and check your connection.',
      'On an office network, show the message to your IT team. A proxy that holds answers back causes this.',
    ],
  },
  'auto-mode-cannot-determine-the-safety-of-an-action': {
    side: 'Anthropic',
    means: 'In auto mode, a second model checks each action before it runs. That check failed, so the action was not approved. Your request itself is fine.',
    todo: [
      'Wait a few seconds. Claude usually retries by itself, and the next attempt tends to work.',
      'If it keeps failing, carry on with reading and planning, and come back to the blocked action later.',
      'You do not need to change any settings.',
    ],
  },
  'the-server-returned-no-safety-verdict': {
    side: 'Anthropic',
    means: 'Auto mode asked the server whether an action was safe and got no answer, so the action did not run.',
    todo: [
      'Send another message so Claude tries again.',
      'If the message says the conversation is too long for the check, run /compact first.',
      'To approve actions yourself instead, switch out of auto mode.',
    ],
  },
  'agent-terminated-early-due-to-an-api-error': {
    side: 'Anthropic',
    means: 'A subagent, a helper Claude started for part of the task, hit an error and stopped before it finished.',
    todo: [
      'Read the text after the colon. That is the real error, so paste that part here.',
      'Once that error clears, ask Claude to retry the task.',
    ],
  },
  'the-prompt-to-confirm-went-unanswered': {
    side: 'Your plan',
    means: 'Claude Code asked you to agree to pay usage credits for this model, and the question closed without an answer.',
    todo: [
      'Send your message again and answer the question when it comes back.',
      'Or run /model and pick a model that does not bill usage credits.',
    ],
  },
  'could-not-update-your-spend-limit': {
    side: 'Your plan',
    means: 'You tried to change your spending limit and the server refused the change.',
    todo: [
      'If the message gives a reason, pick an amount that fits it, such as a lower one.',
      'If it gives no reason, try once more.',
      'If it still fails, change the limit in your billing settings on claude.ai.',
    ],
  },
  'spend-limit-reached': {
    side: 'Your organization',
    means: 'Your company routes Claude Code through its own gateway, and you reached the spending cap your company set there.',
    todo: [
      'If the message shows a date, wait for that reset.',
      'Otherwise ask the person who runs the gateway at your company to raise the cap.',
    ],
  },
  'couldnt-save-your-login': {
    side: 'Your login',
    means: 'You signed in, but Claude Code could not store the login on this computer, so the sign-in did not finish.',
    todo: [
      'On a Mac, unlock your login keychain, then run /login again.',
      'On Windows or Linux, run /login again.',
    ],
  },
  'could-not-resolve-authentication-method': {
    side: 'Your login',
    means: 'Claude Code started a request with no login and no key at all.',
    todo: [
      'In a normal session, run /login.',
      'In a background or cloud session, update Claude Code, then check that your key or token is set where that session starts.',
      'Run /status to see which login Claude Code finds.',
    ],
  },
  'your-organization-has-disabled-api-key-authentication': {
    side: 'Your organization',
    means: 'Your organization turned off API keys, and Claude Code is still sending one.',
    todo: [
      'If the message names ANTHROPIC_API_KEY, remove it from your terminal settings and any .env file, then start Claude Code again.',
      'Run /login and sign in with your Claude account.',
      'Run /status to confirm the key is no longer in use.',
    ],
  },
  'your-organization-has-disabled-claude-subscription-access': {
    side: 'Your organization',
    means: 'Your organization does not allow signing in to Claude Code with a Claude subscription.',
    todo: [
      'Ask your admin to turn on Claude Code access for your organization.',
      'Or sign in with a Claude Console API key instead.',
    ],
  },
  'claude-login-not-accepted': {
    side: 'Your login',
    means: 'You tried to start a cloud session, and the server did not accept the login saved on this computer. It usually expired.',
    todo: ['Run /login, finish signing in, then start the session again.'],
  },
  'mcp-server-needs-you-to-sign-in-again': {
    side: 'Your login',
    means: 'A connected tool (an MCP server) rejected its saved sign-in in the middle of your session. Claude Code itself is still signed in.',
    todo: [
      'Run /mcp, select the server the message names, and sign in again from its menu.',
      'If the message mentions a header or a helper script, the fix is in that server\u2019s configuration. Update it, then reconnect from /mcp.',
    ],
  },
  'sign-in-timed-out-while-waiting-for-you-to-continue': {
    side: 'Your login',
    means: 'The sign-in asked you to confirm your account, and the confirmation stayed open too long.',
    todo: ['Run /login again and confirm the account straight away.'],
  },
  'aws-credentials-expired-or-invalid': {
    side: 'Your login',
    means: 'You use Claude through Amazon Web Services, and your AWS sign-in expired.',
    todo: [
      'If the message names a command, such as aws sso login, run it in another terminal window and finish the browser sign-in. Then try again.',
      'If the message says the credentials are managed by this environment, try again or contact your administrator.',
    ],
  },
  'google-cloud-credentials-expired-or-invalid': {
    side: 'Your login',
    means: 'You use Claude through Google Cloud, and your Google Cloud sign-in expired.',
    todo: [
      'Run the command the message names, or gcloud auth application-default login, and finish the sign-in. Then try again.',
      'If the message says the credentials are managed by this environment, try again or contact your administrator.',
    ],
  },
  'oauth-scope-requirement': {
    side: 'Your login',
    means: 'Your saved login is older than a feature you just used, and it lacks a permission that feature needs.',
    todo: ['Run /login. You do not need to log out first.'],
  },
  'anthropic-profile-login-expired': {
    side: 'Your login',
    means: 'The saved login for your Anthropic Console profile expired, and Claude Code cannot renew it by itself.',
    todo: [
      'If the message starts with "Login expired", run /login.',
      'If an administrator set the profile up for you, ask them for a new credential.',
    ],
  },
  'unable-to-connect-to-anthropic-services': {
    side: 'Your network',
    means: 'During first setup, Claude Code checks that it can reach Anthropic. That check failed, so it stopped before the sign-in step.',
    todo: [
      'Check your internet connection and try again.',
      'If the message names a proxy setting, ask your network team to allow Claude Code through it.',
      'If your network is open and it still fails, Claude Code may not be available in your country yet.',
    ],
  },
  'socket-is-closed': {
    side: 'Your network',
    means: 'The connection was cut while the answer was still arriving. A company proxy on Windows is the most common cause.',
    todo: [
      'Run claude update, then send your message again.',
      'If it keeps failing on the same network, show the message to your IT team.',
    ],
  },
  'api-returned-an-empty-or-malformed-response': {
    side: 'Your network',
    means: 'Something between you and Anthropic answered in Anthropic\u2019s place, such as a Wi-Fi sign-in page or a company gateway.',
    todo: [
      'On guest or hotel Wi-Fi, open a browser, finish the Wi-Fi sign-in, then try again.',
      'Read the "Response:" part of the message. It names the system that answered.',
      'On a company network, send that part to your IT team.',
    ],
  },
  'host-not-allowed-in-a-cloud-session': {
    side: 'Your setup',
    means: 'A cloud session can reach only the websites on its allowed list. The site Claude needed is not on it.',
    todo: [
      'Open the cloud environment for editing, from where you start cloud sessions.',
      'Under Network access, choose Limited and add the blocked domain to Allowed domains.',
      'Save. The next run uses the new list.',
    ],
  },
  'the-proxy-refused-the-connection': {
    side: 'Your network',
    means: 'Claude tried to read an artifact through your company proxy, and the proxy refused to open the connection.',
    todo: [
      'Check the proxy address and password in your proxy setting.',
      'Ask your network team to allow the host named in the message.',
    ],
  },
  'couldnt-send-feedback': {
    side: 'Your setup',
    means: 'The report you sent with /feedback did not arrive. Treat it as not received.',
    todo: [
      'If the message says you are not signed in, run /login and send it again.',
      'If it says "timed out" or "couldn\u2019t reach the service", send it again. The dialog keeps your text.',
      'If it mentions your organization, your organization does not allow feedback reports.',
    ],
  },
  'mcp-server-connection-timed-out-during-a-sleep-or-clock-change': {
    side: 'Your setup',
    means: 'A connected tool (an MCP server) lost its connection because your computer went to sleep or its clock changed.',
    todo: ['Run /mcp, select the server, and choose Reconnect.'],
  },
  'unable-to-resize-image': {
    side: 'Your request',
    means: 'Claude Code could not shrink the image you attached before sending it.',
    todo: [
      'Save the image as PNG or JPEG and attach it again.',
      'If the message gives a size limit, make the image smaller than that first.',
    ],
  },
  'model-is-not-a-recognized-model-id': {
    side: 'Your request',
    means: 'The model name you gave is not one Claude Code knows. It kept the model you had.',
    todo: [
      'Run /model with nothing after it and pick from the list.',
      'If the name is new, run claude update and try again.',
    ],
  },
  'model-not-found': {
    side: 'Your request',
    means: 'You switched to a model by name, and Claude Code could not confirm that model exists for your account.',
    todo: [
      'Run /model with nothing after it and pick from the list.',
      'Use a short name such as sonnet or opus instead of a full model ID.',
    ],
  },
  'claude-code-does-not-support-this-model': {
    side: 'Your setup',
    means: 'Your copy of Claude Code is too old for the model you picked, or for what your organization requires.',
    todo: [
      'Run claude update.',
      'If the update does not go far enough, you are on the stable channel. Move to the latest channel and update again.',
      'To keep working right now, run /model and pick another model.',
    ],
  },
  'model-is-restricted-by-your-organizations-settings': {
    side: 'Your organization',
    means: 'Your organization\u2019s admin turned this model off.',
    todo: [
      'Run /model and pick from the models your organization allows.',
      'If you need this model, ask your admin to enable it.',
    ],
  },
  'response-exceeded-the-output-token-maximum': {
    side: 'Your request',
    means: 'Claude\u2019s answer hit the length limit for one reply and was cut off.',
    todo: [
      'Type "continue" to get the rest.',
      'Next time, ask for the work in smaller pieces, such as one file or one section per reply.',
    ],
  },
  'tool-use-or-thinking-block-mismatch': {
    side: 'Your request',
    means: 'The saved conversation got into a broken state, so Anthropic rejects every new message in it.',
    todo: [
      'Run claude update first. Older versions caused this in normal use.',
      'Press Esc twice, or run /rewind, to step back to a point before the broken turn.',
    ],
  },
  'usage-policy-refusal': {
    side: 'Your request',
    means: 'Something in the conversation triggered a check against Anthropic\u2019s Usage Policy, so Claude declined to answer.',
    todo: [
      'Press Esc twice, or run /rewind, to step back before that turn. Then rephrase.',
      'If you cannot tell which turn caused it, run /clear. Your old conversation stays available in /resume.',
    ],
  },
  'safety-measures-flagged-a-cybersecurity-topic': {
    side: 'Your request',
    means: 'The model flagged the conversation as a cybersecurity topic and stopped.',
    todo: [
      'If your request was not about security, run /feedback to report the false alarm.',
      'Press Esc twice, or run /rewind, to step back before that turn and try a different approach.',
      'If your job needs this kind of work, apply to the Cyber Verification Program named in the official section.',
    ],
  },
  'output-blocked-by-content-filtering-policy': {
    side: 'Your request',
    means: 'A filter stopped the answer Claude was writing.',
    todo: [
      'Rephrase your last message or ask for it another way.',
      'Press Esc twice, or run /rewind, to step back before that turn.',
    ],
  },
  'effort-isnt-available-with-thinking-turned-off': {
    side: 'Your setup',
    means: 'You turned extended thinking off and set the effort level above high. The model does not accept those two together.',
    todo: ['Lower the effort level to high or below, or', 'turn thinking back on.'],
  },
  'no-such-tool-available': {
    side: 'Your setup',
    means: 'Claude tried to use a tool that is not available in this session. Claude sees the error too and carries on.',
    todo: [
      'If it happened once, do nothing.',
      'If a connected tool keeps failing this way, run /mcp, check its status and reconnect it.',
    ],
  },
  'mcp-server-is-disabled': {
    side: 'Your setup',
    means: 'Claude tried to use a connected tool (an MCP server) that is switched off.',
    todo: [
      'If you switched it off on purpose, do nothing.',
      'If Claude needs it, switch it back on from /mcp.',
    ],
  },
  'file-is-covered-by-a-read-deny-rule': {
    side: 'Your setup',
    means: 'A permission rule says Claude may not read this file, so Claude Code also refuses to change it.',
    todo: [
      'If Claude should be able to change the file, remove or narrow the rule in /permissions.',
      'If the file must stay untouched, leave it. The rule is doing its job.',
    ],
  },
  'setting-blocks-writes-outside-the-working-directories': {
    side: 'Your setup',
    means: 'Claude tried to save a file outside your project folder, and a setting blocks that.',
    todo: [
      'If Claude should not write there, do nothing.',
      'To allow that folder, run /add-dir followed by the folder path.',
    ],
  },
  'file-is-not-valid-utf-8': {
    side: 'Your setup',
    means: 'The file is saved in an older text format that Claude\u2019s edit tool cannot handle. Nothing was changed.',
    todo: [
      'Let Claude make the change with a shell command instead, as the message suggests, or',
      'save the file as UTF-8 in your editor and ask Claude to edit it again.',
    ],
  },
  'git-is-not-installed-on-this-mac': {
    side: 'Your setup',
    means: 'Claude Code needed git, the tool that tracks file changes, and this Mac does not have it yet.',
    todo: ['Open Terminal, run xcode-select --install, finish the install, then try again.'],
  },
  'webfetch-cannot-fetch-localhost': {
    side: 'Your setup',
    means: 'Claude\u2019s web tool does not open addresses on your own computer or office network, such as localhost.',
    todo: ['Usually nothing. Claude switches to another tool that can reach local addresses.'],
  },
  'claude-code-is-unable-to-fetch-from-a-host': {
    side: 'Anthropic',
    means: 'Before Claude opens a web page, the site is checked against Anthropic\u2019s safety blocklist. This site is on it, so Claude did not visit it.',
    todo: ['Give Claude another source for the same information, or paste the text you need into the chat.'],
  },
  'webfetch-domain-safety-check-failed': {
    side: 'Your network',
    means: 'Before Claude opens a web page, the site is checked for safety. The check could not finish, so the page was not opened.',
    todo: [
      'If the message says "rate-limited", carry on without that page and try once more later.',
      'If it says "Unable to verify", your network may block api.anthropic.com. Ask your IT team to allow it.',
    ],
  },
  'could-not-locate-the-claude-cli-on-path': {
    side: 'Your setup',
    means: 'The VS Code extension on Windows cannot find where Claude Code is installed.',
    todo: [
      'Open PowerShell outside VS Code and run where.exe claude. If it prints nothing, Claude Code is not on your PATH.',
      'Add its folder to PATH in Windows environment variables, not in your PowerShell profile.',
      'Restart VS Code.',
    ],
  },
  'claude-code-process-exited-with-code-n': {
    side: 'Your setup',
    means: 'Claude Code stopped unexpectedly inside your editor or app. The number does not say why. The real error is in the logs.',
    todo: [
      'In VS Code, click Show logs next to the error.',
      'Or open a terminal in the same project and run claude. The real error usually shows there. Paste it here.',
      'Run claude doctor to check the installation.',
    ],
  },
  'transcript-writes-are-failing': {
    side: 'Your setup',
    means: 'Claude Code cannot save this conversation to disk. You can keep working, but recent messages may be missing if you resume later.',
    todo: [
      'If the message says ENOSPC, your disk is full. Free some space.',
      'If it says EACCES, EPERM or EROFS, Claude Code is not allowed to write to its folder. Fix the folder permissions.',
      'The warning clears by itself after the next successful save.',
    ],
  },
  'restored-the-code-but-skipped-files': {
    side: 'Your setup',
    means: '/rewind put your files back, except for some it chose not to touch, such as linked files.',
    todo: [
      'Ask Claude to reverse its own edits to the skipped files.',
      'Or restore those files from git if your project uses it.',
    ],
  },
  'no-files-were-restored': {
    side: 'Your setup',
    means: '/rewind could not put your files back. Running it again fails the same way if the backups are gone.',
    todo: [
      'Ask Claude to reverse its edits, or restore the files from git.',
      'If a file could not be written, fix its permissions and run /rewind again.',
    ],
  },
};

/** Common messages that live on other official pages and are not in the error reference table. */
export const EXTRA_MESSAGES: Array<{ message: string; title: string; url: string; note: Note }> = [
  {
    message: 'command not found: claude',
    title: 'The claude command is not found',
    url: `${OFFICIAL_INSTALL_URL}`,
    note: {
      side: 'Your setup',
      means: 'Your terminal cannot find Claude Code. Either the install did not finish, or the terminal was open before the install and has not noticed it yet.',
      todo: [
        'Close the terminal window, open a new one and type claude again.',
        'If it still fails, run the installer again and read its last lines for a message about your PATH.',
        'You can skip the terminal: the Claude desktop app has Claude Code built in.',
      ],
    },
  },
  {
    message: "'claude' is not recognized as an internal or external command",
    title: 'The claude command is not found (Windows)',
    url: `${OFFICIAL_INSTALL_URL}`,
    note: {
      side: 'Your setup',
      means: 'Windows cannot find Claude Code. Either the install did not finish, or the terminal was open before the install.',
      todo: [
        'Close the terminal window, open a new one and type claude again.',
        'If it still fails, run the installer again.',
        'You can skip the terminal: the Claude desktop app has Claude Code built in.',
      ],
    },
  },
];

/** The official reference files a few sign-in errors under "Authentication". */
const CATEGORY_ALIAS: Record<string, string> = { Authentication: 'Authentication errors' };

export function categoryLabel(category: string): string {
  const c = CATEGORY_ALIAS[category] ?? category;
  return c === 'Other pages' ? 'Explained on its own official page' : c;
}

export function noteFor(section: { category: string; url: string }): { note: Note; specific: boolean } {
  const anchor = section.url.split('#')[1] ?? '';
  const specific = SECTION_NOTES[anchor];
  if (specific) return { note: specific, specific: true };
  const category = CATEGORY_ALIAS[section.category] ?? section.category;
  return { note: CATEGORY_NOTES[category] ?? CATEGORY_NOTES['Other pages'], specific: false };
}
