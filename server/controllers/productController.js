import Product from '../models/Product.js';
import { uploadToCloudinary, deleteFromCloudinary } from '../utils/cloudinaryUpload.js';

export const getAllProducts = async (req, res) => {
  try {
    const { search, category, sort } = req.query;
    let query = {};

    if (search) {
      query.$text = { $search: search };
    }

    if (category && category !== 'All') {
      query.category = category;
    }

    let productsQuery = Product.find(query);

    if (sort === 'price-low') {
      productsQuery = productsQuery.sort({ price: 1 });
    } else if (sort === 'price-high') {
      productsQuery = productsQuery.sort({ price: -1 });
    } else if (sort === 'newest') {
      productsQuery = productsQuery.sort({ createdAt: -1 });
    } else if (sort === 'oldest') {
      productsQuery = productsQuery.sort({ createdAt: 1 });
    } else {
      productsQuery = productsQuery.sort({ createdAt: -1 });
    }

    const products = await productsQuery;

    res.json({
      success: true,
      count: products.length,
      products,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (product) {
      res.json(product);
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createProduct = async (req, res) => {
  try {
    const { title, description, price, category, tags } = req.body;

    if (!req.files || !req.files.thumbnail || !req.files.file) {
      return res.status(400).json({ message: 'Both thumbnail and file are required' });
    }

    const thumbnailResult = await uploadToCloudinary(
      req.files.thumbnail[0].buffer,
      'digital-store/thumbnails',
      'image'
    );

    const fileResult = await uploadToCloudinary(
      req.files.file[0].buffer,
      'digital-store/files',
      'raw'
    );

    const product = await Product.create({
      title,
      description,
      price,
      category,
      thumbnail: thumbnailResult.secure_url,
      thumbnailPublicId: thumbnailResult.public_id,
      fileUrl: fileResult.secure_url,
      filePublicId: fileResult.public_id,
      fileName: req.files.file[0].originalname,
      fileSize: req.files.file[0].size,
      tags: tags ? tags.split(',').map(tag => tag.trim()) : [],
    });

    res.status(201).json({
      success: true,
      product,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const { title, description, price, category, tags, featured } = req.body;

    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    product.title = title || product.title;
    product.description = description || product.description;
    product.price = price || product.price;
    product.category = category || product.category;
    product.featured = featured !== undefined ? featured : product.featured;

    if (tags) {
      product.tags = tags.split(',').map(tag => tag.trim());
    }

    if (req.files && req.files.thumbnail) {
      if (product.thumbnailPublicId) {
        await deleteFromCloudinary(product.thumbnailPublicId, 'image');
      }
      const thumbnailResult = await uploadToCloudinary(
        req.files.thumbnail[0].buffer,
        'digital-store/thumbnails',
        'image'
      );
      product.thumbnail = thumbnailResult.secure_url;
      product.thumbnailPublicId = thumbnailResult.public_id;
    }

    if (req.files && req.files.file) {
      if (product.filePublicId) {
        await deleteFromCloudinary(product.filePublicId, 'raw');
      }
      const fileResult = await uploadToCloudinary(
        req.files.file[0].buffer,
        'digital-store/files',
        'raw'
      );
      product.fileUrl = fileResult.secure_url;
      product.filePublicId = fileResult.public_id;
      product.fileName = req.files.file[0].originalname;
      product.fileSize = req.files.file[0].size;
    }

    const updatedProduct = await product.save();

    res.json({
      success: true,
      product: updatedProduct,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    if (product.thumbnailPublicId) {
      await deleteFromCloudinary(product.thumbnailPublicId, 'image');
    }

    if (product.filePublicId) {
      await deleteFromCloudinary(product.filePublicId, 'raw');
    }

    await Product.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Product deleted successfully',
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getFeaturedProducts = async (req, res) => {
  try {
    const products = await Product.find({ featured: true })
      .sort({ createdAt: -1 })
      .limit(6);

    res.json({
      success: true,
      count: products.length,
      products,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getRelatedProducts = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    const relatedProducts = await Product.find({
      category: product.category,
      _id: { $ne: product._id },
    })
      .limit(4)
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: relatedProducts.length,
      products: relatedProducts,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
