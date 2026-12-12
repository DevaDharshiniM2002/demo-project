export default function ProductImage({ product, size = "md" }) {
  const isUrl = /^(https?:|\/)/.test(product.image);
  return (
    <div className={`pimg pimg-${size}`} style={{ background: product.tint }}>
      {isUrl ? (
        <img src={product.image} alt={product.name} loading="lazy" />
      ) : (
        <span role="img" aria-label={product.name}>{product.image}</span>
      )}
    </div>
  );
}
