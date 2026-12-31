import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Download, FileText, Mail } from 'lucide-react';
import { SHOWROOM_PRODUCT_BY_SLUG } from '@/config/showroomProducts';
import { COMPANY } from '@/config/company';
import PageNotFound from '@/lib/PageNotFound';

function Catalogue({ product }) {
  if (!product.catalogue) {
    return <p className="text-sm text-muted-foreground">No approved catalogue is available for this product yet.</p>;
  }

  return (
    <div className="space-y-4">
      <iframe
        title={`${product.name} catalogue`}
        src={product.catalogue}
        className="h-[min(70vh,48rem)] w-full rounded border"
      />
      <a href={product.catalogue} download className="inline-flex items-center gap-2 underline">
        <Download aria-hidden="true" className="h-4 w-4" /> Download catalogue
      </a>
    </div>
  );
}

export default function ProductDetail() {
  const { slug } = useParams();
  const product = SHOWROOM_PRODUCT_BY_SLUG[slug];

  if (!product) return <PageNotFound />;

  const emailSubject = encodeURIComponent(`Product enquiry: ${product.name}`);
  const emailHref = `mailto:${COMPANY.email}?subject=${emailSubject}`;

  return (
    <article className="elqavon-product-page min-h-[70vh] px-4 pb-16 pt-28 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <Link to="/" className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-primary underline-offset-4 hover:underline">
          <ArrowLeft aria-hidden="true" className="h-4 w-4" /> Return to homepage
        </Link>

        <header className="elqavon-product-hero mb-8">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-accent">ELQAVON product information</p>
            <h1 className="font-heading text-4xl font-bold tracking-tight sm:text-5xl">{product.name}</h1>
            <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted-foreground">
              {product.overview || `Approved public information for ${product.name} has not been supplied yet. Contact ELQAVON for current details.`}
            </p>
            <p className="mt-4 text-sm font-medium">Availability: {product.availability}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={`${emailHref}&body=${encodeURIComponent(`Please arrange a demonstration of ${product.name}.`)}`} className="inline-flex min-h-10 items-center rounded bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
                Request a demo
              </a>
              <a href={`${emailHref}&body=${encodeURIComponent(`Please provide a quotation for ${product.name}.`)}`} className="inline-flex min-h-10 items-center rounded border border-primary px-4 py-2 text-sm font-semibold text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
                Request a quotation
              </a>
              <a href={emailHref} className="inline-flex min-h-10 items-center rounded px-4 py-2 text-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
                <Mail aria-hidden="true" className="mr-2 h-4 w-4" />Contact sales
              </a>
            </div>
          </div>
          <figure>
            <img src={product.artwork.src} alt={product.artwork.alt} className="elqavon-product-art" />
            <figcaption className="mt-2 text-center text-xs text-muted-foreground">Illustrative concept artwork, not a verified product photograph or screenshot.</figcaption>
          </figure>
        </header>

        {product.images.length > 0 ? (
          <section aria-labelledby="product-gallery" className="elqavon-product-section">
            <h2 id="product-gallery" className="mb-4 font-heading text-2xl font-semibold">Product images</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {product.images.map(image => (
                <figure key={image.src}>
                  <img src={image.src} alt={image.alt} className="w-full rounded object-cover" />
                  {image.caption && <figcaption className="mt-2 text-sm text-muted-foreground">{image.caption}</figcaption>}
                </figure>
              ))}
            </div>
          </section>
        ) : (
          <section className="elqavon-product-section" aria-label="Product imagery">
            <p className="text-sm text-muted-foreground">Approved product photographs or screenshots have not been supplied.</p>
          </section>
        )}

        {[
          ['Features and capabilities', 'features'],
          ['Technical specifications', 'specifications'],
          ['Supported integrations', 'integrations'],
          ['Industries and use cases', 'industries'],
        ].map(([heading, field]) => (
          <section key={field} className="elqavon-product-section" aria-labelledby={`product-${field}`}>
            <h2 id={`product-${field}`} className="mb-4 font-heading text-2xl font-semibold">{heading}</h2>
            {product[field].length > 0 ? (
              <ul className="list-disc space-y-2 pl-5">
                {product[field].map(item => <li key={item}>{item}</li>)}
              </ul>
            ) : (
              <p className="text-sm text-muted-foreground">Approved {heading.toLowerCase()} have not been supplied for publication.</p>
            )}
          </section>
        ))}

        <section className="elqavon-product-section grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="mb-4 font-heading text-2xl font-semibold">Product catalogue</h2>
            <Catalogue product={product} />
          </div>
          <div>
            <h2 className="mb-4 font-heading text-2xl font-semibold">Technical datasheet</h2>
            {product.datasheet ? (
              <a href={product.datasheet} download className="inline-flex items-center gap-2 underline">
                <FileText aria-hidden="true" className="h-4 w-4" /> Download technical datasheet
              </a>
            ) : (
              <p className="text-sm text-muted-foreground">No approved technical datasheet is available for this product yet.</p>
            )}
          </div>
        </section>
      </div>
    </article>
  );
}
