import React, { useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { useClassifiedCategories } from '@/hooks/classifieds/useClassifiedCategories';
import ClassifiedsHeader from '@/components/ClassifiedsHeader';
import ClassifiedsFooter from '@/components/classifieds/ClassifiedsFooter';
import ClassifiedsList from '@/components/classifieds/ClassifiedsList';
import { ClassifiedFilters } from '@/types/classifieds';

const ClassifiedCategoryPage = () => {
    const { urlName } = useParams<{ urlName: string }>();
    const { data: categoriesData } = useClassifiedCategories();
    
    // Find the current category to display its name
    const currentCategory = categoriesData?.response?.find(cat => cat.urlName === urlName);
    
    // Preselect this category; leaving the other filters unset loads the most recent ads
    const categoryId = currentCategory?.categoryId;
    const name = currentCategory?.name;
    const filters = useMemo<ClassifiedFilters>(
        () => (categoryId && name ? { selectedCategory: categoryId, category: name } : {}),
        [categoryId, name]
    );
    
    console.log('🎯 Category page loaded - urlName:', urlName, 'categoryId:', currentCategory?.categoryId);
    console.log('🎯 Filters state:', filters);
    console.log('🎯 selectedCategory value:', filters.selectedCategory);
    return (
        <div className="min-h-screen flex flex-col">
            <ClassifiedsHeader />
            <main className="flex-grow bg-gray-50 py-8">
                <div className="container mx-auto px-4">
                    <div className="flex justify-between items-center mb-8">
                        <h1 className="text-3xl font-bold text-gray-900 mb-2">
                            {currentCategory?.name || 'Category'}
                            <span className="text-gray-600 text-base font-normal ml-2">
                                - {currentCategory?.shortDescription || `Browse classifieds in the ${urlName} category`}
                            </span>
                        </h1>
                    </div>

                    <ClassifiedsList filters={filters} categoryName={urlName} />
                </div>
            </main>
            <ClassifiedsFooter />
        </div>
    );
};

export default ClassifiedCategoryPage;