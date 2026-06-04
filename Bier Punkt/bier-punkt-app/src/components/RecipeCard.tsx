import { Clock, Droplets, FlaskConical } from 'lucide-react';
import type { Recipe } from '@/data/recipes';

interface RecipeCardProps {
  recipe: Recipe;
}

export default function RecipeCard({ recipe }: RecipeCardProps) {
  return (
    <div className="group cursor-pointer">
      {/* Image */}
      <div className="relative rounded-2xl overflow-hidden mb-4 aspect-[4/3]">
        <img
          src={recipe.image}
          alt={recipe.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center gap-1 shadow-md">
          <Clock size={14} className="text-primary" />
          <span className="text-xs font-semibold text-on-surface">{recipe.duration}</span>
        </div>
      </div>

      {/* Content */}
      <h3 className="font-serif text-xl font-semibold group-hover:text-primary transition-colors mb-1">
        {recipe.title}
      </h3>
      <p className="text-on-surface-variant text-base line-clamp-2 leading-relaxed">
        {recipe.description}
      </p>
      <div className="flex gap-4 mt-3 text-sm font-semibold text-on-surface-variant">
        <span className="flex items-center gap-1">
          <Droplets size={14} /> ABV {recipe.abv}
        </span>
        <span className="flex items-center gap-1">
          <FlaskConical size={14} /> IBU {recipe.ibu}
        </span>
      </div>
    </div>
  );
}
