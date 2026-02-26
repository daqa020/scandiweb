import { Component } from 'react';
import { toKebabCase } from '../../utils/helpers';
import styles from './AttributeSelector.module.css';

class AttributeSelector extends Component {
  render() {
    const {
      attribute,
      selectedValue,
      onSelect,
      selectable = true,
      testIdPrefix = 'product-attribute',
    } = this.props;

    const attrKebab = toKebabCase(attribute.name);

    return (
      <div
        className={styles.attributeContainer}
        data-testid={`${testIdPrefix}-${attrKebab}`}
      >
        <h4 className={styles.attributeName}>
          {attribute.name.toUpperCase()}:
        </h4>
        <div className={styles.attributeOptions}>
          {attribute.items.map((item) => {
            const isSelected = selectedValue === item.value;
            const isSwatch = attribute.type === 'swatch';

            const testId = isSelected
              ? `${testIdPrefix}-${attrKebab}-${item.value}-selected`
              : `${testIdPrefix}-${attrKebab}-${item.value}`;

            return (
              <button
                key={item.id}
                className={`${styles.option} ${
                  isSwatch ? styles.swatchOption : styles.textOption
                } ${isSelected ? styles.selected : ''} ${
                  !selectable ? styles.disabled : ''
                }`}
                style={
                  isSwatch
                    ? { backgroundColor: item.value }
                    : undefined
                }
                data-testid={testId}
                onClick={() => selectable && onSelect && onSelect(attribute.id, item.value)}
                disabled={!selectable}
                type="button"
                title={item.displayValue}
              >
                {!isSwatch && item.value}
              </button>
            );
          })}
        </div>
      </div>
    );
  }
}

export default AttributeSelector;
