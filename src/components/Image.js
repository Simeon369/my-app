import product from '../product';

export default function Image(props) {
  const { className, style } = props || {};
  return (
    <img src={product.image} alt={product.name} className={className} style={style} />
  );
}


