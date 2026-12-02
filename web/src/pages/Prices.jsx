import { priceList } from '../content.js';
import { PageHero, SectionTitle } from '../components/Sections.jsx';

function PriceTable({ items }) {
  return (
    <table className="price-table">
      <tbody>
        {items.map(([work, price]) => (
          <tr key={work}><td>{work}</td><td>{price}</td></tr>
        ))}
      </tbody>
    </table>
  );
}

export default function Prices() {
  return (
    <>
      <PageHero title="Цены на электромонтажные работы" />

      <section className="section">
        <div className="container">
          <SectionTitle title="Прайс-лист"
            subtitle="м.п. — метр погонный. Если единица измерения не указана, стоимость приведена за штуку или услугу." />
          <div className="price-groups">
            {priceList.map((group) => (
              <div key={group.group} className="price-group">
                <h3>{group.group}</h3>
                {group.items && <PriceTable items={group.items} />}
                {group.sections?.map((section) => (
                  <div key={section.title} className="price-subgroup">
                    <h4>{section.title}</h4>
                    <PriceTable items={section.items} />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
