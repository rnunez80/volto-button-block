import React from 'react';
import cx from 'classnames';
import { UniversalLink } from '@plone/volto/components';
import { flattenToAppURL, isInternalURL } from '@plone/volto/helpers';
import { defineMessages, useIntl } from 'react-intl';

const messages = defineMessages({
  ButtonText: {
    id: 'Button text',
    defaultMessage: 'Button text',
  },
});

const View = ({ data, isEditMode, className }) => {
  const intl = useIntl();

  // Determine if there is a link
  const hasLink = data.href && data.href.length > 0;
  let urlRaw = '';
  if (hasLink) {
    if (Array.isArray(data.href)) {
      urlRaw = data.href[0]?.['@id'] || data.href[0] || '';
    } else {
      urlRaw = data.href?.['@id'] || data.href || '';
    }
  }

  // Guard against undefined when checking type
  urlRaw = typeof urlRaw === 'string' ? urlRaw : '';

  // Check the type of link
  const isMailto = hasLink && urlRaw.startsWith('mailto:');
  const isDownload = hasLink && urlRaw.includes('@@download');
  const isInternal = hasLink && isInternalURL(urlRaw);
  const isExternal = hasLink && /^(http|https):/.test(urlRaw) && !isDownload;

  // Flatten the URL if present
  const url = hasLink ? flattenToAppURL(urlRaw) : '';

  const titleSpan = (
    <span className="button-title">
      {data.title || intl.formatMessage(messages.ButtonText)}
    </span>
  );

  // Description span
  const descriptionSpan = data.description ? (
    <span className="button-desc">{data.description}</span>
  ) : null;

  const textPosition = data.textPosition || 'center';
  const buttonStyle = data.style || 'rounded';
  const buttonSize = data.size || 'medium';
  const emphasis = data.emphasis || 'primary';

  const buttonClasses = cx(
    'ui button',
    `btn-${emphasis}`,
    emphasis,
    buttonSize,
    `btn-style-${buttonStyle}`,
    textPosition,
    `text-align-${textPosition}`,
  );

  // Determine the link element
  const linkElement = isEditMode ? (
    <button type="button" className={buttonClasses}>
      {titleSpan}
      {descriptionSpan}
    </button>
  ) : isMailto ? (
    <a href={url} className={buttonClasses}>
      {titleSpan}
      {descriptionSpan}
    </a>
  ) : isDownload ? (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={buttonClasses}
    >
      {titleSpan}
      {descriptionSpan}
    </a>
  ) : isInternal ? (
    <UniversalLink href={url} className={buttonClasses}>
      {titleSpan}
      {descriptionSpan}
    </UniversalLink>
  ) : isExternal ? (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={buttonClasses}
    >
      {titleSpan}
      {descriptionSpan}
    </a>
  ) : null;

  return (
    <div
      className={cx('block __button', `button-style-${buttonStyle}`, className)}
    >
      <div className="button container block-inner-container">
        <div className={cx('align', data?.inneralign)}>{linkElement}</div>
      </div>
    </div>
  );
};

export default View;
